// Helper function to convert Editor.js format to your desired format
function convertEditorJsToContent(editorData) {
    if (!editorData || !editorData.blocks) {
        return [];
    }

    return editorData.blocks.map(block => {
        switch (block.type) {
            case 'paragraph':
                return {
                    type: 'paragraph',
                    text: block.data.text || ''
                };

            case 'header':
                return {
                    type: 'header',
                    level: block.data.level || 1,
                    text: block.data.text || ''
                };

            case 'list':
                return {
                    type: 'list',
                    style: block.data.style || 'unordered', // 'ordered' or 'unordered'
                    items: block.data.items || []
                };

            case 'image':
                return {
                    type: 'image',
                    url: block.data.file?.url || block.data.url || '',
                    caption: block.data.caption || ''
                };

            default:
                // For unknown types, try to preserve the data
                return {
                    type: block.type,
                    data: block.data
                };
        }
    });
}

// Helper function to convert your format back to Editor.js format
function convertContentToEditorJs(content) {
    if (!Array.isArray(content)) {
        return { blocks: [] };
    }

    const blocks = content.map(item => {
        switch (item.type) {
            case 'paragraph':
                return {
                    type: 'paragraph',
                    data: {
                        text: item.text || ''
                    }
                };

            case 'header':
                return {
                    type: 'header',
                    data: {
                        text: item.text || '',
                        level: item.level || 1
                    }
                };

            case 'list':
                return {
                    type: 'list',
                    data: {
                        style: item.style || 'unordered',
                        items: item.items || []
                    }
                };

            case 'image':
                return {
                    type: 'image',
                    data: {
                        file: {
                            url: item.url || ''
                        },
                        caption: item.caption || '',
                        withBorder: false,
                        withBackground: false,
                        stretched: false
                    }
                };

            default:
                return {
                    type: item.type,
                    data: item.data || {}
                };
        }
    });

    return { blocks };
}

// Helper function to generate slug
function generateSlug(title) {
    return title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
        .replace(/[^a-z0-9\s-]/g, '') // Remove special chars
        .replace(/\s+/g, '-') // Replace spaces with hyphens
        .replace(/-+/g, '-') // Replace multiple hyphens
        .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
        .trim();
}



module.exports = {
  generateSlug,
  convertContentToEditorJs,
  convertEditorJsToContent
};