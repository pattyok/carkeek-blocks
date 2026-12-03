import icons from './icons';
import { useEffect } from "@wordpress/element";
import PostsInspector from './inspector';
import { ServerSideRender } from "@wordpress/server-side-render";
import { ToolbarGroup, ToolbarButton, Disabled } from '@wordpress/components';

import { withSelect, useSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import {
    Placeholder,
} from "@wordpress/components";
import {  useBlockProps,  BlockControls } from "@wordpress/block-editor";

function customArchiveEdit( props ) {

    const {
        attributes,
        setAttributes,
        clientId,
        name
    } = props;

    const {
        postLayout,
        postTypeSelected,
        blockId,
    } = attributes;
   // Check if this ID is used elsewhere in the editor
	const existingBlock = useSelect( ( select ) => {
		const blocks = select( 'core/block-editor' ).getBlocks();
		// logic to check if blockId matches another block's attribute
		return blocks.some( block => block.clientId !== clientId && block.attributes.blockId === blockId );
	}, [ blockId ] );

	useEffect( () => {
    if ( ! blockId || existingBlock ) {
        setAttributes( { blockId: 'id-' + Math.random().toString(36).substr(2, 9) } );
    }
}, [ blockId, existingBlock ] );


    const blockProps = useBlockProps();

	const { postTypes } = props;

	const selectedPostType = postTypes?.find(
		( type ) => type.slug === postTypeSelected
	);

	const menuName = selectedPostType?.labels?.menu_name

    ?? selectedPostType?.name
    ?? postTypeSelected;

    if (!postTypeSelected) {
        const noPostMessage =__("Select a Post Type from the Block Settings");
        return (
            <div
            { ...blockProps } >
                <PostsInspector { ...props } />
                <Placeholder icon={icons.layout} label={ __("Latest Posts")}>
                    {noPostMessage}
                </Placeholder>
                </div>
        );
    }



    return (

        <div { ...blockProps } >
                <PostsInspector { ...props } />
                <BlockControls>
					<ToolbarGroup>
                        <ToolbarButton
                            icon={ icons.grid }
                            label="Grid Layout"
                            onClick={ () => setAttributes({ postLayout: "grid" })  }
                            isPrimary={postLayout === "grid" ? true : false}
                        />
                        <ToolbarButton
                            icon={ icons.listLayout }
                            label="List Layout"
                            onClick={ () => setAttributes({ postLayout: "list" })  }
                            isPrimary={postLayout === "list" ? true : false}
                        />
					</ToolbarGroup>
            </BlockControls>
			<div className="ck-custom-archive__preview">This is a preview of the {menuName} archive. <br />To update the items, go to <strong>{menuName}</strong> in the Admin Dashboard. To modify the layout use the block settings. </div>
			<Disabled>
			<ServerSideRender
                block={name}
                attributes={attributes}
            />
			</Disabled>
        </div>
    );
}


export default withSelect((select, props) => {

    const { attributes } = props;
    const { postTypeSelected, taxonomySelected, taxonomySelected2 } = attributes;
    const { getEntityRecords,  getPostTypes, getTaxonomies } = select("core");
    const { getSettings } = select( 'core/block-editor' );
    const taxTerms = getEntityRecords('taxonomy', taxonomySelected, { per_page: -1 } );
	const taxTerms2 = getEntityRecords('taxonomy', taxonomySelected2, { per_page: -1 } );
    const { imageSizes } = getSettings();

    let taxonomies = getTaxonomies({ per_page: -1 });
    taxonomies = !Array.isArray(taxonomies)
            ? taxonomies
            : taxonomies.filter(tax => tax.types.includes(postTypeSelected));


    return {
        postTypes: getPostTypes( { per_page: -1 } ),
        taxonomies: taxonomies,
        taxSelected:  Array.isArray(taxonomies) && taxonomies.length == 1 ? taxonomies[0] : taxonomySelected,
        taxTerms: taxTerms,
		taxTerms2: taxTerms2,
        imageSizes: imageSizes,
    };
})(customArchiveEdit);
