// 메인 배너

// 히어로
const heroProducts = document.querySelector('.hero__products');

// 화면 전체를 끊김 없이 채울 수 있도록 제품 반복 목록의 개수를 조정한다.
function updateHeroProducts() {
  const track = heroProducts.querySelector('.hero__track');
  const firstList = track.firstElementChild;
  const cycleWidth = firstList.getBoundingClientRect().width;

  if (!cycleWidth || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const requiredLists = Math.max(3, Math.ceil(heroProducts.clientWidth / cycleWidth) + 1);
  track.style.setProperty('--cycle-width', `${cycleWidth}px`);

  while (track.children.length < requiredLists) {
    track.append(track.children[1].cloneNode(true));
  }

  while (track.children.length > requiredLists) {
    track.lastElementChild.remove();
  }
}

if (heroProducts) {
  const observer = new ResizeObserver(updateHeroProducts);
  observer.observe(heroProducts);
  observer.observe(heroProducts.querySelector('.hero__product-list'));
}

// 맛 소개

// 공통 안내 팝업
const eventPopup = document.querySelector('.event-popup');

// 안내 문구에 맞게 공통 팝업을 열어 준다.
function showEventPopup(title, description, isNotice = false) {
  const popupDescription = eventPopup.querySelector('.event-popup__description');

  eventPopup.querySelector('.event-popup__title').textContent = title;
  popupDescription.textContent = description;
  popupDescription.hidden = !description;
  if (description) {
    eventPopup.setAttribute('aria-describedby', popupDescription.id);
  } else {
    eventPopup.removeAttribute('aria-describedby');
  }
  eventPopup.classList.toggle('event-popup--notice', isNotice);
  eventPopup.showModal();
}

// 기프트 세트 이벤트
const giftButton = document.querySelector('.gift__button');

// 구매 버튼 클릭 시 준비 중 안내를 표시한다.
function showGiftPurchaseNotice() {
  showEventPopup('구매 페이지를 준비 중이에요.', '조금만 기다려 주세요!', true);
}

if (giftButton) {
  giftButton.addEventListener('click', showGiftPurchaseNotice);
}

// 떡볶이 취향 투표
const voteForm = document.querySelector('.vote__form');

// 새 제품을 선택하면 기존 선택을 해제하고 같은 제품을 다시 누르면 선택을 취소한다.
function updateFlavorSelection(event) {
  const selectedFlavor = event.target;

  if (!selectedFlavor.matches('input[name="flavor"]:checked')) {
    return;
  }

  for (const flavor of voteForm.querySelectorAll('input[name="flavor"]:checked')) {
    if (flavor !== selectedFlavor) {
      flavor.checked = false;
    }
  }
}

// 미선택 안내 팝업을 닫으면 첫 제품 카드로 이동한다.
function focusFirstVoteOption() {
  voteForm.querySelector('input[name="flavor"]').focus();
}

// 선택한 맛을 확인한 뒤 투표 완료 팝업을 열거나 미선택 안내를 표시한다.
function submitFlavorVote(event) {
  event.preventDefault();
  const selectedFlavor = voteForm.querySelector('input[name="flavor"]:checked');

  if (!selectedFlavor) {
    showEventPopup('아직 맛을 선택하지 않았어요.', '', true);
    eventPopup.addEventListener('close', focusFirstVoteOption, { once: true });
    return;
  }

  showEventPopup('투표 완료!', '소중한 한 표 감사합니다.');
}

if (voteForm) {
  voteForm.addEventListener('change', updateFlavorSelection);
  voteForm.addEventListener('submit', submitFlavorVote);
}

// 배송비 할인 쿠폰
const couponButton = document.querySelector('.coupon__button');

// 다운로드 버튼을 클릭하면 쿠폰 다운로드 완료 팝업을 표시한다.
function showCouponDownloadNotice() {
  showEventPopup('쿠폰 다운로드 완료!', '쿠폰함을 확인해보세요.');
}

if (couponButton) {
  couponButton.addEventListener('click', showCouponDownloadNotice);
}

// 스크롤 등장 효과
const softMotionTargets = document.querySelectorAll([
  '.hero__brand, .hero__tagline, .hero__title, .hero__promotion, .hero__arrival, .hero__products',
  '.flavor__ribbon',
  '.gift__ribbon, .gift__title, .gift__description, .gift__products, .gift__pill, .gift__price, .gift__plus, .gift__mascot, .gift__bonus-description, .gift__button',
  '.mascot__title, .mascot__description, .mascot__name, .mascot__slogan, .mascot__choices-title, .mascot__card, .mascot__offer',
  '.vote__title, .vote__description, .vote__button',
  '.coupon__title, .coupon__button',
  '.notice__title, .notice__group'
].join(', '));

const scrollMotionTargets = [
  ...document.querySelectorAll('.intro, .flavor__item, .gift__bow, .gift__bubble, .mascot__rabbit, .vote__option, .coupon__display'),
  ...softMotionTargets
];

// 화면에 충분히 들어오면 등장하고 완전히 벗어나면 다음 재생을 위해 초기화한다.
function updateScrollMotion(entries) {
  for (const entry of entries) {
    if (!entry.isIntersecting || entry.intersectionRatio === 0) {
      entry.target.classList.remove('is-visible');
    } else if (entry.intersectionRatio >= 0.12) {
      entry.target.classList.add('is-visible');
    }
  }
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const scrollMotionObserver = new IntersectionObserver(updateScrollMotion, {
    threshold: [0, 0.12]
  });

  for (const target of softMotionTargets) {
    target.classList.add('motion-soft');
  }

  for (const target of scrollMotionTargets) {
    target.classList.add('motion-ready');
    scrollMotionObserver.observe(target);
  }
}
