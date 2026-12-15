(function (window, document) {
  "use strict";

  // 1. Δημιουργία μοναδικού Global Object (το διαβάζει απευθείας το Wappalyzer)
  window.EMD_PLATFORM = {
    name: "EMD",
    fullName: "Electricity Metrics Dashboard",
    version: "2.1",
    vendor: "HauHet plc",
    homepage: "https://hauhet.app/"
  };

  // 2. Προσθήκη αναγνωριστικού attribute στο <html> tag (π.χ. <html data-emd-version="2.0.0">)
  if (document.documentElement) {
    document.documentElement.setAttribute("data-emd-platform", "EMD-v2");
    document.documentElement.setAttribute("data-emd-version", "2.1");
  }
})(window, document);// JavaScript Document