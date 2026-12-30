# How to help

## Tell us about a problem

Open an issue and write the chapter, the lesson, and what is wrong or hard to understand. A photo of the screen helps. Please don't post a student's name or face.

## Change a lesson

The site has no build step. Open `index.html` in a browser, change a file and load the page again.

All maths files are in the folder `maths`. A new subject gets a folder of its own beside it.

- `c10-trig.js` holds the lessons of one chapter: `c10` is the class, `trig` the chapter. `fractions.js` is Class 6 fractions.
- `c10-trig.html` holds the chapter's names, reasons and puzzles.
- `engine.js` runs a lesson, `kit.js` draws pictures, `solid.js` draws 3D shapes, `lesson.css` is the design.
- `applied.js` holds the real uses. Every use needs a source.
- In a text, `{1/2}` is a fraction and `[7]` is a box where the student types 7.

## Rules for the text

- Short sentences and simple words. A student of that class should understand it without help.
- Explain in your own words. Don't copy from a school book.
- Every step says why, not only what.
- Check every number twice.

## After a change

- Changed a chapter name or a lesson list in `maths/data.js`? Run `node tools/build.js`.
- New site name, domain or repository? Change `site.json` and run `node tools/build.js`. It changes every page and writes the `CNAME` file for GitHub Pages.
- New name or UPI ID? Also run `pip install segno`, `python3 tools/support.py`, and `node tools/build.js` again.
