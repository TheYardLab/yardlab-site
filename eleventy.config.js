// =============================================================
// THE YARD LAB · ELEVENTY BUILD CONFIG
// =============================================================

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy({ "src/styles.css": "styles.css" });

  eleventyConfig.addFilter("monthYear", (date) => {
    const d = new Date(date);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return months[d.getMonth()] + " · " + d.getFullYear();
  });

  eleventyConfig.addFilter("monthYearLong", (date) => {
    const d = new Date(date);
    const months = ["January", "February", "March", "April", "May", "June",
                    "July", "August", "September", "October", "November", "December"];
    return months[d.getMonth()] + " " + d.getFullYear();
  });

  // Listings run 60 days from "start" (YYYY-MM-DD); expired ones drop out on the next build.
  eleventyConfig.addFilter("liveAds", (ads) => {
    const now = Date.now();
    return (ads || []).filter((a) => now - new Date(a.start).getTime() < 60 * 24 * 3600 * 1000);
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
}
