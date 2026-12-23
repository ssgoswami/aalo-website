# AALO website maintenance

The website is a static, bilingual GitHub Pages site. The domain is defined by the existing CNAME file; leave that file in place. The main branch, root folder is the publication source.

## Page files
- index.html: home
- about.html, impact.html, work.html: organisation and programme overview
- mobile-library.html, science-on-wheels.html, evening-school.html, blood-donation.html, health-camps.html, covid-oxygen.html, clothes-distribution.html, winter-support.html, community-support.html: individual programmes
- gallery.html: photo albums (filterable by programme)
- news.html, poushmela.html: news and events
- get-involved.html, donate.html, transparency.html, contact.html: participation and official information
- site.css, site.js: shared layout and language/filter controls

## Adding photos
1. Confirm publication permission and check that the photo has no private records, identifiers, payment or medical details.
2. Resize to around 1200 pixels on the longest edge and use WebP or JPEG; strip location metadata. Use a short descriptive filename.
3. Upload the image to the repository root.
4. In gallery.html, copy a photo-card button. Set data-album to the corresponding existing programme slug, replace the image source and alt text, and add Bengali and English captions.
5. The same photo-card can be added in its programme page's gallery. Verify the page and filters after committing.

## Adding videos
Use AALO's official video channel or another approved public video URL. Add video titles and links or privacy-enhanced embed code in gallery.html after permission and content review. Avoid uploading large original video files to GitHub.

## Registrations and donations
This version does not collect forms, send emails, store visitor details, or process donations. Use a verified form backend and official payment details before enabling those features. Do not store private volunteer or donor records in this public repository.
