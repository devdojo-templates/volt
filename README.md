# Volt

<img src="./thumbnail.png" style="width:100%; height:auto" />

The Volt template for DevDojo.

A bold poster-style personal portfolio and blog: a giant chartreuse display name, dark project cards, a hairline writing ledger, and an electric marquee.

Four pages: Home, Projects, Writing and About.

It is written in the HTML syntax of
[DevDojo Framework](https://github.com/thedevdojo/framework).

## What is in it

```
public/              served as it is: images, js, favicon.svg, robots.txt
src/
  pages/             one file for each page
    project/[projects.slug].html    one page for each entry of projects
    writing/[writings.slug].html    one page for each entry of writings
  components/
    layouts/main.html              the page frame: head, nav, footer
    sections/                      the sections pages are made of
    footer.html, nav.html, section-label.html and the rest  parts every page shares
  data/
    site.json                      the site's name, navigation and settings
    collections/*.json             education, experience, marquee, projects, skills, stats and the rest
  css/site.css       the theme: colours, type and motion
  design.md          the design notes
template.json        how DevDojo lists the template
thumbnail.png        the picture DevDojo shows for it
```

A section is a file in `src/components/sections/`. It names what it takes in
`<Props />`, and the `.yml` beside it says how DevDojo's editor shows those
fields.

## Running it

With the `devdojo` command from DevDojo Framework:

```bash
devdojo serve
```

serves the site at `http://localhost:8000` and reloads the page as you edit.

```bash
devdojo lint .
```

checks every page and prints anything that does not compile.
