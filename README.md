# Marea Homes

**A coastal home portfolio with a real-time 3D design planner.** Explore three homes set along Perth’s coast, try 81 design combinations and take a personalised brief to a conversation with a builder.

![Ocean House, an open coastal pavilion looking out over the water at dusk](cottesloe.jpg)

## Try the planner

Download the [project ZIP](https://github.com/Djordje3002/Vela3D/archive/refs/heads/main.zip), extract it and open **index.html** in a current browser. Keep the files together. The viewer, typeface and images are included, so the site can run offline.

1. Pick a suburb, home type or budget in the opening bar. You can also go straight to **Plan in 3D**.
2. Choose the features that matter to you. The planner skips choices you made on the home page.
3. Drag across the model to orbit it. You can also use the on-screen arrows or focus the viewer and press the left and right arrow keys. The circular arrow restores the original view.
4. Review the selections, add optional contact details and click **Create my design brief**. Select a detail in the summary to change it.
5. Choose **Download brief**. The resulting HTML document includes your choices and a snapshot from the current angle when 3D is available. Open the document and use the browser’s print menu to save a PDF.

## Three configurations

These images are rendered directly from the project geometry. The browser uses WebGL lighting, so shadows and surface colours can vary slightly.

| Single storey | Double storey | Split level |
| --- | --- | --- |
| ![Limestone home with a pool and two sun loungers](pool-house.jpg) | ![White two-storey home with a garden](garden-house.jpg) | ![Charcoal home with a slatted pergola](alfresco-house.jpg) |
| 3 bedrooms · Limestone · Pool | 4 bedrooms · White render · Garden | 5 bedrooms · Charcoal timber · Alfresco |

### What changes in the model?

| Selection | Options | Effect |
| --- | --- | --- |
| Home type | Single storey, double storey, split level | Changes the height, floor arrangement and roofline |
| Bedrooms | 3, 4 or 5 | Adjusts the footprint and glazing bays to suggest the extra space |
| Exterior | Limestone, white render, charcoal timber | Changes the walls, roof edges and vertical screening |
| Backyard | Pool, garden, alfresco | Swaps in a pool terrace, a planted garden or an outdoor dining area |
| Location | Six Perth suburbs or a custom entry | Adds the site location to your brief |
| Budget | Five AUD ranges, from under $1m to $5m or more | Records your preferred range for the build and site works |

The four visual choices each have three options, giving **3 × 3 × 3 × 3 = 81** combinations. The model illustrates the building’s overall form. It does not calculate structural dimensions, produce floor plans or estimate construction costs.

## Architecture and motion

The opening animation expands a three-part mark into angled panels of architectural imagery. The panels slide apart to reveal Ocean House, followed by the headline, navigation and planning bar. Reduced-motion settings skip the sequence. The project gallery links each design to a starting point in the planner.

| Dune House · Scarborough | Olive House · City Beach |
| --- | --- |
| ![Dune House with pale masonry and timber screening](scarborough.jpg) | ![Olive House and its shaded pool courtyard](city-beach.jpg) |
| A sheltered entrance and a screened upper floor. | A courtyard connects the kitchen, living space and pool. |

The site uses semantic HTML, CSS and vanilla JavaScript. Three.js constructs the model from geometry in the browser. The landscape stays in place while the building and outdoor area can be replaced independently. Repeated elements such as foliage, cladding and pool tiles use instanced meshes. The viewer starts near the viewport and renders on interaction, resize or animation.

## Development

No installation is required to view the committed site. To work on the model, use Node.js 22.17 or a compatible newer release and npm.

```sh
git clone https://github.com/Djordje3002/Vela3D.git
cd Vela3D
npm install
npm run build
npm run check
```

Edit `model.source.js` and rebuild to regenerate the browser bundle. Changes to the HTML, CSS and interface script only need a refresh. The checks verify script syntax, local references, section IDs, finite instance data, lot boundaries and distinct geometry or materials for all 81 combinations.

For a one-file copy with all assets embedded, run the following command from the project directory.

```sh
node standalone.js
```

Open the resulting `MareaHomes.html` or share it as a single file. For a static web host, serve `index.html` with the local scripts, stylesheet, fonts, images, SVG files and third-party notices in the same directory.

### File guide

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Home page, planner layout, project gallery, team, process and FAQ sections |
| [style.css](style.css) | Layout, responsive controls, typography, transitions and reduced motion |
| [app.js](app.js) | Choices, navigation history, project presets, dialogs and brief export |
| [model.source.js](model.source.js) | Editable Three.js model, scene lighting, orbit controls and fallback |
| [model.js](model.js) | Prebuilt browser bundle including Three.js |
| [test.js](test.js) | Geometry and static checks |
| [standalone.js](standalone.js) | Offline HTML packager |
| [marea.svg](marea.svg) and [marea-icon.svg](marea-icon.svg) | Scalable brand mark and browser icon |

## Browser support and privacy

Use a browser with WebGL 2 and hardware acceleration for the interactive model. Without WebGL 2 the planner displays a sample image for the chosen home type and can still export the selections. Refreshing the page clears the current session. Save the brief before leaving.

Marea Homes is a concept project. The architectural images are AI-generated, the sample homeowner reviews are illustrative, and the project names are fictional. The consultation flow runs locally. It does not send contact information, book appointments or connect to a CRM. A downloaded brief includes any personal details you enter, so review it before sharing.

## Credits

Inspired by the Vela home-builder concept shown by [Arcline Solutions](https://www.instagram.com/arcline_solutions/). The interface, vector mark, imagery and 3D scene were recreated for this independent implementation.

- [Three.js](https://threejs.org/) powers the 3D viewer. See the [MIT licence](Three-LICENSE.txt).
- [Manrope](https://github.com/sharanda/manrope) is bundled locally. See the [SIL Open Font License](Manrope-LICENSE.txt).
