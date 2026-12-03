<?php
/**
 * Registers a "Carkeek Blocks Samples" page with the Carkeek Sample Content
 * plugin (Tools → Sample Pages, or `wp carkeek sample-pages build carkeek-blocks`).
 *
 * The page content lives in samples/carkeek-blocks.html. To update it, build the
 * page, edit it in the block editor, then run:
 *     wp carkeek sample-pages export carkeek-blocks
 *
 * Does nothing unless the Carkeek Sample Content plugin is active.
 *
 * @package CarkeekBlocks
 */

defined( 'ABSPATH' ) || exit;

add_filter(
	'cksc_sample_pages',
	function ( $pages ) {
		$pages['carkeek-blocks'] = array(
			'title'       => 'Carkeek Blocks Samples',
			'slug'        => 'carkeek-blocks-samples',
			'description' => 'Carkeek content blocks and post listing blocks with sample content.',
			'file'         => CARKEEKBLOCKS_PLUGIN_DIR . 'samples/carkeek-blocks.html',
			// Post listing blocks need published posts to show.
			'sample_posts' => 6,
		);
		return $pages;
	}
);
