const ldap = require('ldapjs');

/**
 * Module d'authentification LDAP pour Synology NAS
 * Permet l'authentification des utilisateurs via le serveur LDAP du NAS
 */

class LDAPAuth {
  constructor(config) {
    this.config = {
      url: config.url || process.env.LDAP_URL || 'ldap://localhost:389',
      baseDN: config.baseDN || process.env.LDAP_BASE_DN || 'dc=example,dc=com',
      bindDN: config.bindDN || process.env.LDAP_BIND_DN || '',
      bindPassword: config.bindPassword || process.env.LDAP_BIND_PASSWORD || '',
      userSearchBase: config.userSearchBase || process.env.LDAP_USER_SEARCH_BASE || '',
      userSearchFilter: config.userSearchFilter || process.env.LDAP_USER_SEARCH_FILTER || '(uid={{username}})',
      groupSearchBase: config.groupSearchBase || process.env.LDAP_GROUP_SEARCH_BASE || '',
      adminGroup: config.adminGroup || process.env.LDAP_ADMIN_GROUP || 'instructors',
      timeout: config.timeout || parseInt(process.env.LDAP_TIMEOUT) || 5000,
      reconnect: config.reconnect !== undefined ? config.reconnect : true
    };

    this.enabled = process.env.LDAP_ENABLED === 'true';
  }

  /**
   * Crée un client LDAP avec les options configurées
   */
  _createClient() {
    return ldap.createClient({
      url: this.config.url,
      timeout: this.config.timeout,
      connectTimeout: this.config.timeout,
      reconnect: this.config.reconnect
    });
  }

  /**
   * Authentifie un utilisateur via LDAP
   * @param {string} username - Nom d'utilisateur
   * @param {string} password - Mot de passe
   * @returns {Promise<Object|null>} - Informations utilisateur ou null si échec
   */
  async authenticate(username, password) {
    if (!this.enabled) {
      return null;
    }

    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    const client = this._createClient();

    try {
      // Étape 1: Bind avec le compte de service (si configuré)
      if (this.config.bindDN && this.config.bindPassword) {
        await this._bind(client, this.config.bindDN, this.config.bindPassword);
      }

      // Étape 2: Rechercher l'utilisateur
      const userDN = await this._findUser(client, username);

      if (!userDN) {
        client.unbind();
        return null;
      }

      // Étape 3: Tenter de bind avec les credentials de l'utilisateur
      const userClient = this._createClient();
      try {
        await this._bind(userClient, userDN, password);
      } catch (error) {
        userClient.unbind();
        client.unbind();
        return null; // Mot de passe incorrect
      }

      // Étape 4: Récupérer les informations complètes de l'utilisateur
      const userInfo = await this._getUserInfo(client, userDN);

      // Étape 5: Vérifier l'appartenance aux groupes
      const groups = await this._getUserGroups(client, userDN);
      const isAdmin = groups.includes(this.config.adminGroup);

      userClient.unbind();
      client.unbind();

      return {
        username: username,
        dn: userDN,
        email: userInfo.mail || `${username}@mivegec.fr`,
        displayName: userInfo.displayName || userInfo.cn || username,
        groups: groups,
        role: isAdmin ? 'admin' : 'student'
      };

    } catch (error) {
      client.unbind();
      console.error('LDAP authentication error:', error);
      throw new Error(`LDAP authentication failed: ${error.message}`);
    }
  }

  /**
   * Effectue un bind LDAP
   */
  _bind(client, dn, password) {
    return new Promise((resolve, reject) => {
      client.bind(dn, password, (err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    });
  }

  /**
   * Recherche un utilisateur par son nom d'utilisateur
   */
  _findUser(client, username) {
    return new Promise((resolve, reject) => {
      const searchBase = this.config.userSearchBase || this.config.baseDN;
      const filter = this.config.userSearchFilter.replace('{{username}}', username);

      const opts = {
        filter: filter,
        scope: 'sub',
        attributes: ['dn']
      };

      client.search(searchBase, opts, (err, res) => {
        if (err) {
          return reject(err);
        }

        let userDN = null;

        res.on('searchEntry', (entry) => {
          userDN = entry.objectName;
        });

        res.on('error', (err) => {
          reject(err);
        });

        res.on('end', () => {
          resolve(userDN);
        });
      });
    });
  }

  /**
   * Récupère les informations d'un utilisateur
   */
  _getUserInfo(client, userDN) {
    return new Promise((resolve, reject) => {
      const opts = {
        scope: 'base',
        attributes: ['cn', 'mail', 'displayName', 'givenName', 'sn', 'uid']
      };

      client.search(userDN, opts, (err, res) => {
        if (err) {
          return reject(err);
        }

        let userInfo = {};

        res.on('searchEntry', (entry) => {
          userInfo = entry.object;
        });

        res.on('error', (err) => {
          reject(err);
        });

        res.on('end', () => {
          resolve(userInfo);
        });
      });
    });
  }

  /**
   * Récupère les groupes d'un utilisateur
   */
  _getUserGroups(client, userDN) {
    return new Promise((resolve, reject) => {
      if (!this.config.groupSearchBase) {
        return resolve([]);
      }

      const opts = {
        filter: `(member=${userDN})`,
        scope: 'sub',
        attributes: ['cn']
      };

      client.search(this.config.groupSearchBase, opts, (err, res) => {
        if (err) {
          return reject(err);
        }

        const groups = [];

        res.on('searchEntry', (entry) => {
          if (entry.object.cn) {
            groups.push(entry.object.cn);
          }
        });

        res.on('error', (err) => {
          reject(err);
        });

        res.on('end', () => {
          resolve(groups);
        });
      });
    });
  }

  /**
   * Test de connexion LDAP
   */
  async testConnection() {
    if (!this.enabled) {
      return { success: false, message: 'LDAP is disabled' };
    }

    const client = this._createClient();

    try {
      if (this.config.bindDN && this.config.bindPassword) {
        await this._bind(client, this.config.bindDN, this.config.bindPassword);
        client.unbind();
        return { success: true, message: 'LDAP connection successful' };
      } else {
        client.unbind();
        return { success: true, message: 'LDAP connection successful (anonymous bind)' };
      }
    } catch (error) {
      client.unbind();
      return { success: false, message: `LDAP connection failed: ${error.message}` };
    }
  }
}

module.exports = LDAPAuth;
