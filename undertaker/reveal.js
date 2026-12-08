// 스크롤 진입 시 [data-reveal] 요소에 .in 을 붙여 나타나게 한다. data-delay(ms)로 순차 등장.
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target;
    setTimeout(() => el.classList.add('in'), Number(el.dataset.delay || 0));
    io.unobserve(el);
  }
}, { threshold: 0.18 });
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

// 플레이 영상: <video> 에 src 를 넣으면 재생 버튼이 영상을 재생한다.
document.querySelectorAll('.video').forEach((box) => {
  const v = box.querySelector('video'), b = box.querySelector('.play');
  if (!v || !b) return;
  b.addEventListener('click', () => { if (v.querySelector('source')?.src || v.src) { b.hidden = true; v.controls = true; v.play(); } });
  v.addEventListener('play', () => { b.hidden = true; v.controls = true; });
});

// 미리보기용: 주소 끝에 #static 을 붙이면 애니메이션 없이 모두 표시
if (location.hash === "#static") document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("in"));
