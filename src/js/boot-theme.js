(function(){ var t = "auto"; try{ t = localStorage.getItem("theme") || "auto"; }catch(e){}
  var d = t === "dark" || (t === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = d ? "dark" : "light";
  var m = document.querySelector('meta[name="theme-color"]'); if(m) m.content = d ? "#191716" : "#f7f2eb"; })();