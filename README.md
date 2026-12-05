<div align="center">
 
# Jeremy's Marvelous Markdown Importer
 
**Import GitHub-flavored Markdown into InDesign as real, fully styled text, so writing that starts in Markdown doesn't have to be rebuilt by hand.**
 
<!-- TODO: replace YOUR-USERNAME/YOUR-REPO in the two badge addresses below. They update themselves once the repo has a release and a LICENSE file. -->
[![Latest release](https://img.shields.io/github/v/release/YOUR-USERNAME/YOUR-REPO)](../../releases)
[![License](https://img.shields.io/github/license/YOUR-USERNAME/YOUR-REPO)](LICENSE)
![Platform: macOS and Windows](https://img.shields.io/badge/platform-macOS_and_Windows-lightgrey)
![Adobe InDesign](https://img.shields.io/badge/Adobe-InDesign-FF3366)
 
[Download](../../releases) · [User guide](docs/user-guide.md) · [Syntax reference](docs/syntax.md) · [All features](docs/features.md) · [Report a problem](../../issues)
 
<!-- TODO: add a screenshot, ideally the Markdown source beside the InDesign result.
![A Markdown file and the InDesign document made from it](docs/images/before-after.png)
-->
 
</div>
 
---
 
A lot of writing starts in Markdown now: documentation, README files, release notes, anything drafted with an AI assistant. InDesign is where that writing has to end up looking good, and getting it there by hand means re-styling every heading, rebuilding every table, and re-linking every link. I built this script so you don't have to.
 
Nothing comes in as a picture of text or a pile of local overrides. When the import finishes, you have a normal InDesign story that you can edit, restyle, and export like any other.
 
## Key features
 
- **Real InDesign text** in named paragraph, character, table, cell, and object styles
- **Native InDesign table of contents** built from your headings, with page numbers and PDF bookmarks
- **Real InDesign footnotes** that renumber themselves and move with the text
- **Native tables and lists**, with column alignment, columns sized to their content, and numbering that keeps working when you edit
- **Emoji support**, in color, including GitHub shortcodes like `:rocket:`
- **Working hyperlinks**, including links that jump to a heading in the document
- **Task lists as real check boxes** your reader can tick in an interactive PDF
- **Images** placed from local files or downloaded from the web, badges included
- **Block quotes, the five GitHub callouts, and collapsible sections**, each with its own bar and styles
- **An import report** that names every issue and the page it's on
- **Your styles, your look**: edit one styles document and every import follows it
 
See [all features](docs/features.md) for the full list.
 
## Quick start
 
### Install
 
1. Download the latest `.jsx` file from the [Releases](../../releases) page.
2. In InDesign, open **Window > Utilities > Scripts**.
3. Right-click the **User** folder and choose **Reveal in Finder** (macOS) or **Reveal in Explorer** (Windows).
4. Put the `.jsx` file in the **Scripts Panel** folder that opens.
 
### Import a file
 
1. Open a document and put your text cursor where the Markdown should go, or select a text frame. If no document is open, the script makes one for you.
2. Double-click the script in the Scripts panel, then click **Browse** and choose your `.md` file.
3. Click **Import Markdown**.
 
The first run creates a styles document for you, so there's nothing to set up beforehand.
 
To try it on something realistic, import [the sample README](samples/Sample_Pixelkit_README.md) with **Download web images** and **Generate table of contents** checked.
 
<!-- TODO: add a screenshot of the launch dialog.
![The launch dialog](docs/images/launch-dialog.png)
-->
 
## What it understands
 
The Markdown people write on GitHub, plus the HTML and emoji that show up in real README files.
 
| You write | You get in InDesign |
| :--- | :--- |
| `# Heading` | A heading in its own paragraph style, listed in the table of contents |
| `**bold**`, `*italic*`, `` `code` `` | Named character styles |
| `- item` and `1. item` | Native bulleted and numbered lists, nested to any depth |
| `- [ ] task` | A real check box |
| A pipe table | A native InDesign table with a header row and column alignment |
| `> quote` and `> [!NOTE]` | A block quote or a callout, with a bar down the side |
| `[^1]` | An InDesign footnote |
| `![alt](image.png)` | An anchored image, with its alternative text stored for export |
| `:rocket:` | A color emoji |
 
<details>
<summary><b>Show the HTML tags it supports</b></summary>
 
Inside a line: `<br>`, `<sub>`, `<sup>`, `<kbd>`, `<u>`, `<ins>`, `<del>`, `<s>`, `<mark>`, `<b>`, `<strong>`, `<i>`, `<em>`, `<code>`, and `<a>`.
 
On a line of their own: `<h1>` to `<h6>`, `<hr>`, `<img>`, `<p align>`, `<div align>`, `<center>`, and `<details>` with `<summary>`.
 
Any other tag is left visible as text, and the import report names it.
 
</details>
 
The [syntax reference](docs/syntax.md) shows every construct as you type it and as it comes out. It's a Markdown file itself, so you can import it to see the results.
 
## Documentation
 
- **[User guide](docs/user-guide.md)**: the import options, Import Settings, restyling, and the import report
- **[Syntax reference](docs/syntax.md)**: every piece of supported Markdown and HTML, with examples
- **[All features](docs/features.md)**: the long version of the list above
- **[Sample document](samples/Sample_Pixelkit_README.md)**: a realistic README to try the importer on
- **[Changelog](CHANGELOG.md)**: what changed in each release
 
## Requirements
 
- Adobe InDesign on macOS or Windows <!-- TODO: state the oldest version you have tested, for example "InDesign 2022 or later" -->
- For color emoji: the Noto Color Emoji SVG font, which comes with current versions of InDesign. EmojiOne is used if it isn't there.
- For downloading web images on Windows: Windows 10 or later
 
## What it doesn't do
 
- **Math.** Formulas between dollar signs come in as the text you typed.
- **Mermaid diagrams.** The diagram's source comes in as a code block.
- **Syntax coloring.** Code blocks keep their spacing and monospace font, but not GitHub's colors.
- **The newest emoji.** Adobe's copy of the emoji font stops a few years back, so the occasional recent one shows as a box. The report tells you where.
 
## Feedback
 
I'd run it on one of your own real files before you rely on it for production work. If something comes in wrong, [open an issue](../../issues) and attach the Markdown that caused it, along with the saved import report if there is one.
 
## Credits
 
- Emoji shortcode names come from GitHub's [gemoji](https://github.com/github/gemoji) list, used under the MIT License.
- Color emoji are drawn with Noto Color Emoji, which is installed with InDesign. The font isn't included in this repository.
 
## License
 
<!-- TODO: choose a license, add a LICENSE file, and name it here, for example: "Distributed under the MIT License. See LICENSE for details." -->
 
