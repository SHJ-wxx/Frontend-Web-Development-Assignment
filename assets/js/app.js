if (!window.jQuery) {
  document.getElementById("jquery-notice").hidden = false;
  for (const button of document.querySelectorAll(".site-header button, #home-view button")) {
    button.disabled = true;
  }
}

window.jQuery?.(function ($) {
  const greeting = "안녕하세요!";
  const missionGuides = {
    "1999": {
      open: {
        message: "‘주제별 디렉터리 열기’를 누르세요.",
        target: "#directory-open",
        context: "1999년 10월 야후코리아는 검색창 아래에 14개 주제를 두 열로 나란히 보여 줬어요."
      },
      choose: {
        message: "참고자료에서 ‘동네 도서관 안내’를 여세요.",
        target: "#directory-goal",
        context: "당시 ‘참고자료’ 밑에는 도서관, 사전, 전화번호처럼 필요한 정보를 찾는 분류가 모여 있었어요."
      },
      retry: {
        message: "다른 항목을 열었어요. ‘동네 도서관 안내’를 찾아보세요.",
        target: "#directory-goal",
        context: "사이트를 찾을 때는 큰 주제 아래의 작은 분류가 단서였어요. 도서관은 ‘참고자료’에서 찾았죠."
      },
      complete: {
        message: "1999년 미션 완료. 도서관 상세를 열었어요.",
        context: "한 달 뒤인 11월 18일, 야후코리아는 디렉터리 분류를 가나다순으로 바꿨어요."
      }
    },
    "2005": {
      open: {
        message: "미니홈피에서 ‘방명록’을 여세요.",
        target: "#guestbook-open",
        context: "미니홈피 주인은 스킨으로 화면을 꾸미고 가구와 소품을 골라 미니룸에 자기 취향을 담았어요."
      },
      write: {
        message: `인사말 칸에 ‘${greeting}’를 입력하세요.`,
        target: "#guestbook-message",
        context: "친구의 미니홈피에 들른 사람은 방명록에 짧은 글로 인사와 안부를 남겼어요."
      },
      register: {
        message: "‘등록’을 눌러 인사를 남기세요.",
        target: "#guestbook-submit",
        context: "방문자가 남긴 인사는 주인의 미니홈피에 방명록 게시물로 올라갔어요. 짧은 글로도 다녀갔다는 흔적을 남길 수 있었죠."
      },
      complete: {
        message: "2005년 미션 완료. 방명록에 인사를 남겼어요.",
        context: "2004년 말에는 글로 인사를 남기던 방명록에 음성 기능도 추가됐어요. 휴대폰으로 목소리를 녹음해 안부를 전할 수 있었죠."
      }
    },
    "2014": {
      open: {
        message: "소식에서 ‘글쓰기’를 여세요.",
        target: "#story-open",
        context: "2014년 1월 앱 2.0에서는 친구의 글을 읽다가 ‘소식’에서 바로 반응을 남길 수 있었어요."
      },
      choose: {
        message: "‘예시 사진 선택’을 눌러 커피 사진을 담으세요.",
        target: "#story-photo",
        context: "카카오스토리에서는 글과 사진, 동영상으로 일상을 나눴어요. 앱에서 글을 쓰거나 사진을 고를 수 있었죠."
      },
      publish: {
        message: "사진과 글을 확인하고 ‘올리기’를 누르세요.",
        target: "#story-publish",
        context: "사진과 글을 함께 올리면 친구들이 소식에서 그날의 이야기를 읽고 느낌을 남길 수 있었어요."
      },
      complete: {
        message: "2014년 미션 완료. 새 글이 소식 맨 위에 올라왔어요.",
        context: "내가 올린 스토리는 앱 2.0의 ‘내스토리’에서 시간순으로 보거나 사진만 모아 볼 수 있었어요."
      }
    },
    "2026": {
      open: {
        message: "검색창에서 ‘AI탭 열기’를 누르세요.",
        target: "#ai-open",
        context: "2026년 6월 정식 공개된 AI탭은 네이버의 PC와 모바일 검색창에서 바로 시작할 수 있었어요."
      },
      ask: {
        message: "인터넷 박물관에 관한 추천 질문을 선택하세요.",
        target: "#ai-question",
        context: "AI탭의 시작 화면에는 직접 묻는 입력창과 탐색을 시작할 수 있는 추천 질문이 함께 나왔어요."
      },
      follow: {
        message: "미션 진행 중. 첫 답변을 읽고 사진 공유에 관한 후속 질문을 선택하세요.",
        target: "#ai-follow-question",
        context: "검색 결과에서 답변과 관련된 질문을 고르면 같은 대화에서 주제를 좁혀 갈 수 있었어요."
      },
      complete: {
        message: "2026년 미션 완료. 후속 답변을 확인했어요.",
        context: "AI탭은 앞선 대화를 바탕으로 답변을 이어 가고, 답변과 연결된 출처도 확인할 수 있게 했어요."
      }
    }
  };
  const directoryDescriptions = {
    arts: "동네 골목의 풍경을 필름 사진으로 소개합니다.",
    press: "학생 기자들이 만든 주간 소식지입니다.",
    jobs: "직업별 인터뷰와 취업 준비 자료를 모았습니다.",
    travel: "기차역마다 들를 만한 여행지를 소개합니다.",
    web: "처음 배우는 HTML과 개인 홈페이지 꾸미기 강좌입니다.",
    library: "도서 대출 방법과 독서 모임을 소개하는 가상의 도서관 안내입니다.",
    school: "학교 행사와 동아리 활동을 안내합니다.",
    town: "지역의 명소와 교통편을 모았습니다.",
    film: "주말에 함께 본 영화의 감상평을 나눕니다.",
    stargazing: "별자리를 찾아보고 밤하늘 관측 계획을 나누는 가상의 모임입니다.",
    law: "일상에서 만나는 법률 용어를 풀이합니다.",
    language: "여러 지역의 사투리와 그 뜻을 정리합니다.",
    walk: "동네 공원과 산책로 정보를 나눕니다.",
    people: "동네에서 만난 이웃들의 인터뷰를 담았습니다."
  };
  const badgeStoragePrefix = "k-web-archive:badges:v1:";
  const badgeEarnedValue = "1";
  const earnedBadges = new Set();

  const $views = $("[data-view]");
  const $navButtons = $(".main-nav [data-view-target]");
  const $eraCards = $("[data-era-select]");
  const $badgeCards = $(".badge-card");
  const $celebration = $("#badge-celebration");
  const $singleBadge = $celebration.find(".badge-celebration__single");
  const $celebrationSet = $celebration.find(".badge-celebration__set");
  const burstDirections = [
    [-28, -46], [4, -55], [35, -40], [55, -19], [57, 10], [42, 37],
    [12, 49], [-17, 45], [-42, 32], [-55, 8], [-51, -22], [-15, -28]
  ];
  const $storageStatus = $(".storage-status");
  const $experiences = $("[data-experience-era]");
  const $guideStatus = $(".guide-status");
  const $guideContext = $("#guide-context");
  const $missionTargets = $("[data-mission-target]");
  const $directoryEntries = $("[data-directory-entry]");
  const $guestbookOpen = $("#guestbook-open");
  const $guestbook = $("#guestbook");
  const $guestbookForm = $("#guestbook-form");
  const $guestbookMessage = $("#guestbook-message");
  const $guestbookError = $("#guestbook-error");
  const $guestbookEntry = $("#guestbook-entry");
  const $storyPhoto = $("#story-photo");
  const $storyPublish = $("#story-publish");
  const referenceButton = document.getElementById("reference-load");
  const referenceStatus = document.getElementById("reference-status");
  const referenceResult = document.getElementById("reference-result");
  const referenceTitle = document.getElementById("reference-title");
  const referenceSummary = document.getElementById("reference-summary");
  const referenceSource = document.getElementById("reference-source");
  const referenceButtonLabel = referenceButton.textContent;
  const $conditionsButton = $("#badge-conditions-toggle");
  const $conditionsPanel = $("#badge-conditions");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeEra = null;
  let missionStep = null;
  let referenceRequest = null;
  let conditionsOpen = false;

  function resetReferences() {
    referenceRequest?.abort();
    referenceRequest = null;
    referenceButton.removeAttribute("aria-disabled");
    referenceButton.textContent = referenceButtonLabel;
    referenceStatus.textContent = "";
    referenceResult.hidden = true;
    referenceTitle.textContent = "";
    referenceSummary.textContent = "";
    referenceSource.textContent = "";
    referenceSource.removeAttribute("href");
  }

  async function loadReferences() {
    if (!activeEra || referenceRequest) return;

    const eraId = activeEra;
    const request = new AbortController();
    referenceRequest = request;
    referenceButton.setAttribute("aria-disabled", "true");
    referenceResult.hidden = true;
    referenceStatus.textContent = "참고 자료를 불러오는 중이에요.";

    try {
      const response = await fetch("./assets/data/era-references.json", {
        signal: request.signal,
        cache: "no-cache"
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const references = await response.json();
      if (referenceRequest !== request) return;
      if (!references || typeof references !== "object" || Array.isArray(references)) {
        throw new Error("Invalid reference data");
      }

      const reference = references[eraId];
      referenceButton.textContent = referenceButtonLabel;
      if (reference == null) {
        referenceStatus.textContent = "이 시대의 참고 자료가 없어요.";
        return;
      }

      const { title, summary, sourceLabel, sourceUrl } = reference;
      if (![title, summary, sourceLabel, sourceUrl].every(value => typeof value === "string" && value.trim())) {
        throw new Error("Incomplete reference");
      }
      const source = new URL(sourceUrl);
      if (source.protocol !== "https:") throw new Error("Invalid source URL");

      referenceTitle.textContent = title;
      referenceSummary.textContent = summary;
      referenceSource.textContent = `출처 · ${sourceLabel}`;
      referenceSource.href = source.href;
      referenceResult.hidden = false;
      referenceStatus.textContent = "참고 자료를 불러왔어요. 아래에서 요약과 출처를 확인할 수 있어요.";
    } catch {
      if (referenceRequest !== request) return;

      referenceStatus.textContent = "참고 자료를 불러오지 못했어요. 다시 시도해 주세요.";
      referenceButton.textContent = "참고 자료 다시 시도";
    } finally {
      if (referenceRequest === request) {
        referenceRequest = null;
        referenceButton.removeAttribute("aria-disabled");
      }
    }
  }

  referenceButton.addEventListener("click", loadReferences);

  $conditionsButton.on("click", function () {
    conditionsOpen = !conditionsOpen;
    const duration = reducedMotion.matches ? 0 : 200;
    $conditionsPanel.stop(true);

    if (conditionsOpen) {
      if ($conditionsPanel.prop("hidden")) {
        $conditionsPanel.hide().prop("hidden", false);
      }
      $conditionsButton.attr("aria-expanded", "true");
      $conditionsPanel.slideDown(duration);
    } else {
      $conditionsPanel.slideUp(duration, function () {
        $conditionsPanel.prop("hidden", true);
        $conditionsButton.attr("aria-expanded", "false");
      });
    }
  });

  reducedMotion.addEventListener("change", function (event) {
    if (event.matches) {
      $conditionsPanel.finish();
      finishCelebration();
    }
  });

  function renderCollection() {
    $badgeCards.each(function () {
      const $card = $(this);
      const earned = earnedBadges.has($card.attr("data-era"));
      $card.toggleClass("is-earned", earned);
      $card.find(".badge-state").text(earned ? "획득 완료" : "미획득");
      $card.find("[data-badge-mission]").prop("hidden", earned);
    });
    $(".collection-progress strong").text(`${earnedBadges.size}/${$badgeCards.length}`);
    $("#collection-progress").prop("value", earnedBadges.size);
  }

  function showStorageWarning() {
    if ($storageStatus.text()) return;

    $storageStatus.text("배지 저장소를 사용할 수 없어요. 이 페이지에서 계속 모을 수 있어요. 새로고침하거나 페이지를 닫으면 일부 배지가 사라질 수 있어요.");
  }

  function readStoredBadges(storage) {
    for (const eraId of Object.keys(missionGuides)) {
      if (storage.getItem(badgeStoragePrefix + eraId) === badgeEarnedValue) {
        earnedBadges.add(eraId);
      }
    }
  }

  function restoreBadges() {
    try {
      readStoredBadges(window.localStorage);
    } catch {
      showStorageWarning();
    }
    renderCollection();
  }

  function awardBadge(eraId) {
    if (earnedBadges.has(eraId)) return false;

    let newlyEarned = false;
    try {
      const storage = window.localStorage;
      // Incorporate awards from another tab even if its storage event is still queued.
      readStoredBadges(storage);
      if (!earnedBadges.has(eraId)) {
        newlyEarned = true;
        earnedBadges.add(eraId);
        storage.setItem(badgeStoragePrefix + eraId, badgeEarnedValue);
      }
    } catch {
      newlyEarned ||= !earnedBadges.has(eraId);
      earnedBadges.add(eraId);
      showStorageWarning();
    }
    renderCollection();
    return newlyEarned;
  }

  window.addEventListener("storage", function (event) {
    if (event.key?.startsWith(badgeStoragePrefix) && event.newValue === badgeEarnedValue) {
      restoreBadges();
    }
  });

  function finishCelebration() {
    $celebration.removeClass("is-playing").find(".badge-pixels").remove();
  }

  function addPixelBurst($anchor, extraClass = "") {
    const $burst = $("<span>", { class: "badge-pixels " + extraClass, "aria-hidden": "true" });
    burstDirections.forEach(([x, y], index) => {
      $("<i>", { class: !extraClass && index % 3 === 0 ? "badge-pixel is-star" : "badge-pixel" })
        .css({ "--pixel-x": x, "--pixel-y": y })
        .appendTo($burst);
    });
    $anchor.append($burst);
  }

  function showCelebration(result, $awardedCard, badgeName, progress, collectionComplete) {
    const title = collectionComplete ? "배지 4개를 모두 모았어요" : "배지 획득";
    $celebration.toggleClass("badge-celebration--complete", collectionComplete)
      .attr("data-era", activeEra);
    $("#badge-celebration-title").text(title);
    $celebration.find(".badge-celebration__name")
      .text(collectionComplete ? `마지막 획득 · ${badgeName}` : badgeName);
    $celebration.find(".badge-celebration__count").text(progress);
    $celebration.find(".badge-celebration__button").prop("hidden", !collectionComplete);
    $celebrationSet.empty().prop("hidden", !collectionComplete);
    $singleBadge.empty().prop("hidden", collectionComplete);

    if (collectionComplete) {
      $badgeCards.each(function (index) {
        const $card = $(this);
        const era = $card.attr("data-era");
        const $tile = $("<li>", { "data-era": era })
          .toggleClass("is-last", era === activeEra)
          .css("--badge-order", index);
        const $art = $("<span>", { class: "badge-celebration__art" })
          .append($card.find(".badge-image").clone());
        $tile.append($art, $("<span>").text($card.find("h2").text())).appendTo($celebrationSet);
      });
      if (!reducedMotion.matches) {
        addPixelBurst($celebration, "badge-pixels--left");
        addPixelBurst($celebration, "badge-pixels--right");
      }
    } else {
      $singleBadge.append($awardedCard.find(".badge-image").clone());
      if (!reducedMotion.matches) addPixelBurst($singleBadge);
    }

    $celebration.insertAfter(result)
      .toggleClass("is-playing", !reducedMotion.matches)
      .prop("hidden", false);
  }

  $celebration.on("animationend", function (event) {
    if (event.originalEvent.animationName === "badge-pixel-scatter") finishCelebration();
  });
  window.addEventListener("pagehide", finishCelebration);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) finishCelebration();
  });

  function showMissionStep(step, awardMessage = "") {
    if (missionStep === step) return;

    missionStep = step;
    const instruction = missionGuides[activeEra]?.[step];
    const message = instruction?.message ?? "현재 수행할 수 있는 미션이 없습니다.";
    const context = instruction?.context ?? "";
    if ($guideContext.text() !== context) {
      $guideContext.text(context);
    }
    $guideStatus.text(awardMessage ? `${message} ${awardMessage}` : message);
    $missionTargets.removeClass("mission-target");
    if (instruction?.target) {
      $missionTargets.filter(instruction.target).addClass("mission-target");
    }
  }

  function isMissionStep(eraId, ...steps) {
    return activeEra === eraId && steps.includes(missionStep);
  }

  function completeMission(resultTitle) {
    const resultHeading = $(resultTitle)[0];
    if (awardBadge(activeEra)) {
      const $awardedCard = $badgeCards.filter('[data-era="' + activeEra + '"]');
      const badgeName = $awardedCard.find("h2").text();
      const collectionComplete = earnedBadges.size === $badgeCards.length;
      const progress = `${earnedBadges.size}/${$badgeCards.length}`;
      const completeMessage = collectionComplete ? " 배지 4개를 모두 모았어요." : "";
      showMissionStep("complete", `‘${badgeName}’ 배지를 획득했어요. 수집 현황 ${progress}.${completeMessage}`);
      showCelebration(resultHeading.parentElement, $awardedCard, badgeName, progress, collectionComplete);
    } else {
      showMissionStep("complete");
    }
    resultHeading.focus();
  }

  function resetDirectory() {
    $("#directory-open").attr("aria-expanded", "false").prop("disabled", false);
    $("#directory-detail").prop("hidden", true);
    $(".topic").prop("disabled", false);
    $directoryEntries.prop("hidden", true);
    $("#directory-detail-title, #directory-detail-copy").empty();
    $directoryEntries.prop("disabled", false);
  }

  function resetGuestbook() {
    $("#diary-home").prop("disabled", true);
    $guestbookOpen.attr("aria-expanded", "false").prop("disabled", false);
    $("#minihome-welcome").prop("hidden", false);
    $guestbook.prop("hidden", true);
    $guestbookForm.prop("hidden", false);
    $guestbookMessage.val("").removeAttr("aria-invalid");
    $guestbookError.empty();
    $guestbookEntry.prop("hidden", true).find("p").empty();
  }

  function resetStory() {
    $("#story-open, #story-feed").prop("hidden", false);
    $("#story-composer, #story-post").prop("hidden", true);
    $storyPhoto.prop("disabled", false).find("span").text("예시 사진 선택");
    $storyPublish.prop("disabled", true);
  }

  function resetAiExhibit() {
    $("#ai-search").prop("hidden", false);
    $("#ai-conversation, #ai-first-answer, #ai-follow-up, #ai-follow-answer").prop("hidden", true);
    $("#ai-question, #ai-follow-question").prop("disabled", false);
  }

  const missionResets = {
    "1999": resetDirectory,
    "2005": resetGuestbook,
    "2014": resetStory,
    "2026": resetAiExhibit
  };

  function resetActiveMission() {
    if (!activeEra) return;

    finishCelebration();
    $celebration.prop("hidden", true);
    missionResets[activeEra]();
    resetReferences();
    activeEra = null;
    showMissionStep(null);
  }

  function showView(viewId, focusId) {
    if (viewId === "collection-view") {
      restoreBadges();
    }

    const $view = $views.filter("#" + viewId);
    $views.not($view).prop("hidden", true);
    $view.prop("hidden", false);
    if (viewId !== "experience-view") {
      resetActiveMission();
    }

    $navButtons.removeAttr("aria-current");
    $navButtons.filter('[data-view-target="' + viewId + '"]').attr("aria-current", "page");

    const viewTitle = $view.find("h1").text().trim();
    document.title = viewTitle.replace(/\s+/g, " ") + " | K-WEB ARCHIVE";
    const focusTarget = document.getElementById(focusId);
    if (focusId === "eras-title") {
      focusTarget.scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
    focusTarget.focus({ preventScroll: true });
  }

  function enterExperience(eraId) {
    const $card = $eraCards.filter('[data-era="' + eraId + '"]');
    const $experience = $experiences.filter('[data-experience-era="' + eraId + '"]');
    resetActiveMission();
    activeEra = eraId;

    $("#experience-year").text(eraId);
    $("#experience-title").text($card.find(".era-name").text());
    $("#experience-summary").text($card.find(".era-summary").text());
    $experiences.not($experience).prop("hidden", true);
    $experience.prop("hidden", false);
    showMissionStep("open");

    showView("experience-view", "experience-title");
  }

  $eraCards.on("click", function () {
    enterExperience($(this).attr("data-era"));
  });

  $("[data-badge-mission]").on("click", function () {
    const eraId = $(this).closest(".badge-card").attr("data-era");
    if (!earnedBadges.has(eraId)) {
      enterExperience(eraId);
    }
  });

  $("#directory-open, .topic").on("click", function () {
    if (!isMissionStep("1999", "open")) return;

    $("#directory-open").attr("aria-expanded", "true").prop("disabled", true);
    $(".topic").prop("disabled", true);
    $directoryEntries.prop("hidden", false);
    showMissionStep("choose");
    const entry = $(this).siblings("[data-directory-entry]")[0];
    (entry || document.getElementById("directory-goal")).focus();
  });

  $directoryEntries.on("click", function () {
    if (!isMissionStep("1999", "choose", "retry")) return;

    const entry = $(this).attr("data-directory-entry");
    $("#directory-detail-title").text($(this).text());
    $("#directory-detail-copy").text(directoryDescriptions[entry]);
    $("#directory-detail").prop("hidden", false);

    if (entry === "library") {
      $directoryEntries.prop("disabled", true);
      completeMission("#directory-detail-title");
    } else {
      showMissionStep("retry");
      $("#directory-goal")[0].focus();
    }
  });

  $("#diary-home").on("click", function () {
    if (!isMissionStep("2005", "write", "register", "complete")) return;

    finishCelebration();
    $celebration.prop("hidden", true);
    resetGuestbook();
    showMissionStep("open");
    $guestbookOpen[0].focus();
  });

  $guestbookOpen.on("click", function () {
    if (!isMissionStep("2005", "open")) return;

    $("#diary-home").prop("disabled", false);
    $("#minihome-welcome").prop("hidden", true);
    $guestbook.prop("hidden", false);
    $guestbookOpen.attr("aria-expanded", "true").prop("disabled", true);
    showMissionStep("write");
    $guestbookMessage[0].focus();
  });

  $guestbookMessage.on("input", function () {
    if (!isMissionStep("2005", "write", "register")) return;

    $guestbookMessage.removeAttr("aria-invalid");
    $guestbookError.empty();
    showMissionStep($guestbookMessage.val().trim() === greeting ? "register" : "write");
  });

  $guestbookForm.on("submit", function (event) {
    event.preventDefault();
    if (!isMissionStep("2005", "write", "register")) return;

    const message = $guestbookMessage.val().trim();
    if (message !== greeting) {
      const error = message
        ? `느낌표까지 포함해 ‘${greeting}’를 입력하세요.`
        : `인사말이 비어 있어요. ‘${greeting}’를 입력하세요.`;
      $guestbookMessage.attr("aria-invalid", "true");
      $guestbookError.text(error);
      showMissionStep("write");
      $guestbookMessage[0].focus();
      return;
    }

    $guestbookMessage.val("");
    $guestbookForm.prop("hidden", true);
    $guestbookEntry.prop("hidden", false).find("p").text(greeting);
    completeMission("#guestbook-entry-title");
  });

  $("#story-open").on("click", function () {
    if (!isMissionStep("2014", "open")) return;

    $("#story-open, #story-feed").prop("hidden", true);
    $("#story-composer").prop("hidden", false);
    showMissionStep("choose");
    $storyPhoto[0].focus();
  });

  $storyPhoto.on("click", function () {
    if (!isMissionStep("2014", "choose")) return;

    $storyPhoto.prop("disabled", true).find("span").text("예시 사진 선택됨");
    $storyPublish.prop("disabled", false);
    showMissionStep("publish");
    $storyPublish[0].focus();
  });

  $storyPublish.on("click", function () {
    if (!isMissionStep("2014", "publish")) return;

    $("#story-composer").prop("hidden", true);
    $("#story-feed, #story-post").prop("hidden", false);
    completeMission("#story-post-title");
  });

  $("#ai-open").on("click", function () {
    if (!isMissionStep("2026", "open")) return;

    $("#ai-search").prop("hidden", true);
    $("#ai-conversation").prop("hidden", false);
    showMissionStep("ask");
    $("#ai-question")[0].focus();
  });

  $("#ai-question").on("click", function () {
    if (!isMissionStep("2026", "ask")) return;

    $(this).prop("disabled", true);
    $("#ai-first-answer, #ai-follow-up").prop("hidden", false);
    showMissionStep("follow");
    $("#ai-first-title")[0].focus();
  });

  $("#ai-follow-question").on("click", function () {
    if (!isMissionStep("2026", "follow")) return;

    $(this).prop("disabled", true);
    $("#ai-follow-answer").prop("hidden", false);
    completeMission("#ai-follow-title");
  });

  $("[data-view-target]").on("click", function () {
    const $button = $(this);
    showView($button.attr("data-view-target"), $button.attr("data-focus-target"));
  });

  restoreBadges();
});
