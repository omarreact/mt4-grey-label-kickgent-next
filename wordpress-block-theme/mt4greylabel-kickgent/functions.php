<?php
/**
 * MT4 Grey Label Kickgent theme.
 *
 * The site looks exactly like the MT4 Grey Label Next.js site because it uses the same files: the stylesheets
 * Next.js builds for the site (assets/css/), its brand files and the HTML markup Next.js renders, stored as one
 * Element block per HTML element (inc/element-block.php) so each element can be edited on its own. What React
 * does in the browser is done by assets/js/site.js. The theme adds no CSS of its own, and WordPress's own
 * front-end CSS is switched off so it cannot change the design.
 *
 * @package mt4greylabel-kickgent
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'FGL_VERSION', '1.0.0' );
define( 'FGL_DIR', get_template_directory() );

require FGL_DIR . '/inc/no-wp-css.php';
require FGL_DIR . '/inc/structure.php';
require FGL_DIR . '/inc/element-block.php';
require FGL_DIR . '/inc/forms.php';
require FGL_DIR . '/inc/seo.php';
require FGL_DIR . '/inc/setup.php';

add_action( 'after_setup_theme', function () {
	add_theme_support( 'title-tag' );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
	// Block editor only: the site's stylesheets, so Element blocks look like the site in the editor (assets/editor/:
	// copies of assets/css/ outside of CSS layers and with the site's positioning !important, so that the
	// editor's own styles do not win over them). Never loaded on the site.
	add_theme_support( 'editor-styles' );
	add_editor_style( array(
		'assets/editor/94090db2139e33d7.css',
		'assets/editor/dd63c7233d5d6940.css',
		'assets/editor/editor.css',
	) );
} );

/** Head of the HTML site: theme colour, icons and font preconnects. */
add_action( 'wp_head', function () {
	echo '<meta name="theme-color" content="#6D28D9">' . "\n";
	// A site icon chosen in Settings > General wins; otherwise the theme's brand icons.
	if ( ! has_site_icon() ) {
		echo '<link rel="icon" href="' . esc_url( get_theme_file_uri( 'assets/brand/mt4-grey-label-icon.svg' ) ) . '" type="image/svg+xml">' . "\n";
		echo '<link rel="icon" href="' . esc_url( get_theme_file_uri( 'assets/icon.svg' ) ) . '" type="image/svg+xml">' . "\n";
		echo '<link rel="apple-touch-icon" href="' . esc_url( get_theme_file_uri( 'assets/brand/mt4-grey-label-icon.svg' ) ) . '">' . "\n";
	}
	echo '<link rel="manifest" href="' . esc_url( get_theme_file_uri( 'assets/site.webmanifest' ) ) . '">' . "\n";
}, 2 );

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( 'kg-style-0', get_theme_file_uri( 'assets/css/94090db2139e33d7.css' ), array(), FGL_VERSION );
	wp_enqueue_style( 'kg-style-1', get_theme_file_uri( 'assets/css/dd63c7233d5d6940.css' ), array(), FGL_VERSION );
	wp_enqueue_script( 'kg-site', get_theme_file_uri( 'assets/js/site.js' ), array( 'fgl-wp' ), FGL_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_enqueue_script( 'fgl-wp', get_theme_file_uri( 'assets/js/wp.js' ), array(), FGL_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_localize_script( 'fgl-wp', 'fglWp', array(
		'home' => untrailingslashit( wp_make_link_relative( home_url( '/' ) ) ) . '/',
	) );
} );
