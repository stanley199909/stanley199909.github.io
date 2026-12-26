// Comparison videos: play only while they are on the screen, and always start a before / after pair together.
//
//   - Videos inside the same .shot-pair (or a single .shot) form one group.
//   - A group starts from the beginning when it scrolls into view and pauses when it leaves.
//   - The two clips of a pair have the same length; when one ends, both restart, so they never drift apart.
//   - Muted, no control bar (it would cover the graphs): a click pauses / resumes the whole group.
(function () {
  var VISIBLE_RATIO = 0.4;   // how much of a video must be on the screen before it plays
  if (!('IntersectionObserver' in window)) return;

  function restart(videos) {
    videos.forEach(function (v) {
      v.currentTime = 0;
      var p = v.play();
      if (p) p.catch(function () { /* autoplay refused: the poster and the controls remain */ });
    });
  }

  document.querySelectorAll('[data-compare]').forEach(function (group) {
    var videos = Array.prototype.slice.call(group.querySelectorAll('video'));
    if (!videos.length) return;
    videos.forEach(function (v) {
      v.controls = false;   // the control bar would cover the graph; a click pauses / resumes the whole group instead
      v.addEventListener('click', function () {
        var stop = !v.paused;
        videos.forEach(function (o) { if (stop) o.pause(); else o.play(); });
      });
    });
    videos[0].addEventListener('ended', function () { restart(videos); });
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) restart(videos);
      else videos.forEach(function (v) { v.pause(); });
    }, { threshold: VISIBLE_RATIO }).observe(group);
  });
})();
