# Hasan Rayhan Rabbe · Engineering portfolio

[Live portfolio](https://hrr-lab.github.io/) · [Profile](https://github.com/HRR-Lab) · [LinkedIn](https://www.linkedin.com/in/hasan-rayhan-rabbe/)

Five browser simulations with CSV export. The homepage also includes a single-tone Kaiser FIR demonstration and a clock-controlled lamp preview.

| Simulation | Source and tests |
| --- | --- |
| [EMG filter](https://hrr-lab.github.io/emg.html) | [emg-filter-lab](https://github.com/HRR-Lab/emg-filter-lab) |
| [Sequential tail lights](https://hrr-lab.github.io/taillight-fsm.html) | [taillight-fsm](https://github.com/HRR-Lab/taillight-fsm) |
| [CMOS gates](https://hrr-lab.github.io/cmos-gate-lab.html) | [cmos-gate-lab](https://github.com/HRR-Lab/cmos-gate-lab) |
| [Residential demand](https://hrr-lab.github.io/residential-load-lab.html) | [residential-load-lab](https://github.com/HRR-Lab/residential-load-lab) |
| [Solar charging](https://hrr-lab.github.io/solar.html) | [solar-charging-lab](https://github.com/HRR-Lab/solar-charging-lab) |

## Run locally

Open `index.html` with the fonts, image, stylesheet, JavaScript and five demo pages beside it. The models run in the browser. Links between independent demos point to their hosted URLs.

## Maintenance

GitHub Pages publishes the root of main. Each source repository contains a test suite. Run `node test.cjs` from the corresponding repository before publishing. For the three labs with separate model.js files, embed that source in the hosted HTML in place of the external script tag. Keep the two standalone lab pages identical to their source index.html.

The labs are educational models. They do not include patient data, process design kits or construction drawings. The original font licenses are included.

Run `node test.cjs` with Node.js 18 or later in this repository to check all five hosted pages, CSV column counts, state changes and resets.
