<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'envistudios' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', 'localhost' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'mhd%.ElA|V6be!mif(`tduy#@$Vv&7<8$=bwxpKY|~B}%M2+j/Xa_Tmrvita5+b2' );
define( 'SECURE_AUTH_KEY',  '3h..C]v`p^5?uLMe&m7VF;4eXa6 fkB,7N.AWL ]LqXTZVQ#og_}oT7mD<bH54^Q' );
define( 'LOGGED_IN_KEY',    'BDXf]$cWLT*T*GJ3)Qf &$=Y{TZ -qJ?AjnU8,i4K/)&m9q1?PKyey aY]z-/n~_' );
define( 'NONCE_KEY',        '[ 4+PU^4c:gBT)70x$Q6G>({wx#PW3?`Fqn>Mt,b/^dWy|L@.R085j1*%VT5}=HD' );
define( 'AUTH_SALT',        'GfKt=tqr[.:l3<c3W~A{yaSymIt)6MgiFVQNr+g[nd!fE[Ue|D~SW6AYWQ^5IyL%' );
define( 'SECURE_AUTH_SALT', 'HW|23YV-I%7!~[%l=W9k-B0}Ahr-FQ71n]T~x8m2f$;JW!bB4B9dVqr!Ns2BboeJ' );
define( 'LOGGED_IN_SALT',   '=[<{VPLAvZlv BOl#4bhLh i%J!O/mox?E_c0R](5]gpEiYPx6$#KZW4X&#;uNm$' );
define( 'NONCE_SALT',       'L?l%pSRL0:{.e{>G-#D qEG;quA!Q>Sb2#P=;3|UT%#E*Ab7l53UdG>K]G$u3n5H' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';
