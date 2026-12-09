//-- ======================================================================================================
//-- THE LIST OF DOWNLOADS | VERSION 1.5
//-- OVERVIEW: Maintain tool information and optional project-page links.
//-- FUNCTION OUTLINE: None; downloadGroups supplies the home-page data.
//-- NOTES: Tool links open in the current tab; the header social links open new tabs.
//-- ======================================================================================================
//-- This is the only file you need to edit to add, remove, or change a download.
//-- Each group becomes a heading on the page, and each item becomes one row under it.
//
//   name         what the tool is called
//   description  one or two plain sentences on what it does
//   madeFor      the app or language it runs in, such as 'InDesign'
//   platforms    where it runs, such as 'macOS and Windows'
//   version      optional; leave as '' to show nothing
//   updated      last published script update, YYYY-MM-DD; omit when unknown
//   download     the address the Download button opens
//   page         optional; a project page, such as marvelous-markdown-importer/index.html
//   details      optional; the address of a readme, guide, or repository; leave as '' for no link
//
//-- To host a file on this site, put it in the "downloads" folder and use an address
//   such as 'downloads/My_Script.jsx'.

const downloadGroups = [
    {
        "title": "InDesign scripts",
        "items": [
            {
                "name": "Marvelous Markdown Importer",
                "page": "marvelous-markdown-importer/index.html",
                "description": "Imports a Markdown file as real, styled InDesign text: native tables, lists, footnotes, hyperlinks, a table of contents, and color emoji.",
                "madeFor": "InDesign",
                "platforms": "macOS and Windows",
                "version": "1.0.1",
                "download": "https://github.com/JeremyLHoward/Marvelous-Markdown-Importer/releases/latest",
                "details": "https://github.com/JeremyLHoward/Marvelous-Markdown-Importer#readme",
                "updated": "2026-12-09"
            },
            {
                "name": "InDesign Relinker",
                "description": "Find and relink missing files across one or all open InDesign documents, with subfolder searches, duplicate-match review, and saved search limits.",
                "madeFor": "InDesign (ExtendScript)",
                "platforms": "macOS and Windows",
                "version": "2.0.1",
                "updated": "2026-12-09",
                "page": "indesign-relinker/index.html",
                "download": "https://github.com/JeremyLHoward/InDesign-Relinker/releases/latest",
                "details": ""
            },
            {
                "name": "Document & GREP Report",
                "description": "Explore an InDesign document’s GREP styles, character formatting, and document inventory in a searchable, self-contained HTML report.",
                "madeFor": "InDesign",
                "platforms": "macOS and Windows",
                "version": "1.0.2",
                "updated": "2026-12-09",
                "page": "document-and-grep-report/index.html",
                "download": "https://github.com/JeremyLHoward/Document-and-GREP-Report/releases/latest",
                "details": ""
            },
            {
                "name": "Copy and Paste GREP Styles",
                "description": "Copy selected GREP styles from one paragraph style to multiple paragraph styles in the current InDesign document.",
                "madeFor": "InDesign (ExtendScript)",
                "platforms": "macOS and Windows",
                "version": "1.0.3",
                "page": "copy-paste-grep-styles/index.html",
                "download": "https://github.com/JeremyLHoward/Copy-Paste-GREP-Styles/releases/latest",
                "details": "",
                "updated": "2026-12-09"
            },
            {
                "name": "Copy-Paste Table Column Widths",
                "description": "Copy column widths from one InDesign table and paste them onto another, within a document or across documents.",
                "madeFor": "InDesign (ExtendScript)",
                "platforms": "macOS and Windows",
                "version": "1.0.0",
                "updated": "2026-12-08",
                "page": "copy-paste-table-column-widths/index.html",
                "download": "https://github.com/JeremyLHoward/Copy-Paste-Table-Column-Widths/releases/latest",
                "details": ""
            }
        ]
    },
    {
        "title": "For script writers",
        "items": [
            {
                "name": "ES3 Polyfills for ExtendScript",
                "description": "Adds array methods and JSON.parse, JSON.stringify, and JSON.load to ExtendScript, including JSON shim v4.",
                "madeFor": "ExtendScript",
                "platforms": "Any Adobe app",
                "version": "1.0.0",
                "download": "https://github.com/JeremyLHoward/extendscript-es3-polyfills/releases/latest",
                "details": "https://github.com/JeremyLHoward/extendscript-es3-polyfills#readme",
                "updated": "2026-12-08"
            },
            {
                "name": "ScriptUI Image Encoder",
                "description": "Turn PNG and JPEG images into named, self-contained ExtendScript image strings, with readable source code and four sample images to try.",
                "madeFor": "InDesign (ExtendScript / ScriptUI)",
                "platforms": "macOS and Windows",
                "version": "1.0.0",
                "updated": "2026-12-09",
                "page": "scriptui-image-encoder/index.html",
                "download": "https://github.com/JeremyLHoward/ScriptUI-Image-Encoder/releases/latest",
                "details": ""
            }
        ]
    }
];
