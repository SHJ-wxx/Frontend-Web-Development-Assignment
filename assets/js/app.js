if (!window.jQuery) {
  document.getElementById("jquery-notice").hidden = false;
  for (const button of document.querySelectorAll(".site-header button, #home-view button")) {
    button.disabled = true;
  }
}

window.jQuery?.(function ($) {
  const eraContexts = {
    "1999": "야후코리아는 웹사이트 링크를 주제별로 묶은 디렉터리를 제공했습니다. 이용자는 관심 있는 분류를 따라 사이트를 찾을 수 있었습니다.",
    "2005": "싸이월드 미니홈피의 방명록은 방문자가 짧은 글로 인사와 안부를 남기던 공간이었습니다.",
    "2014": "카카오스토리는 사진과 글로 일상을 공유하는 모바일 SNS였습니다. 2014년 초에 앱 2.0이 공개됐습니다.",
    "2026": "2026년 6월 정식 공개된 네이버 AI탭은 검색창에서 시작하는 대화형 검색 서비스입니다. 답변을 읽고 후속 질문으로 탐색을 이어갈 수 있습니다."
  };
  const greeting = "안녕하세요!";
  const missionGuides = {
    "1999": {
      open: { message: "‘주제별 디렉터리 열기’를 누르세요.", target: "#directory-open" },
      choose: { message: "생활 분류에서 ‘동네 도서관 안내’를 선택하세요.", target: "#directory-goal" },
      retry: { message: "다른 예시의 상세를 열었어요. 생활 분류에서 ‘동네 도서관 안내’를 선택하세요.", target: "#directory-goal" },
      complete: { message: "1999년 미션 완료. 동네 도서관 안내의 상세를 열었어요." }
    },
    "2005": {
      open: { message: "미니홈피에서 ‘방명록’을 여세요.", target: "#guestbook-open" },
      write: { message: `인사말 칸에 ‘${greeting}’를 입력하세요.`, target: "#guestbook-message" },
      register: { message: "‘등록’을 눌러 인사를 남기세요.", target: "#guestbook-submit" },
      complete: { message: "2005년 미션 완료. 방명록에 인사를 남겼어요." }
    },
    "2014": {
      open: { message: "스토리 피드에서 ‘글쓰기’를 여세요.", target: "#story-open" },
      choose: { message: "커피 사진이 있는 ‘예시 사진 선택’을 누르세요.", target: "#story-photo" },
      publish: { message: "‘올리기’를 눌러 사진과 글을 체험 피드에 남기세요.", target: "#story-publish" },
      complete: { message: "2014년 미션 완료. 체험 피드에 사진과 글을 남겼어요." }
    },
    "2026": {
      open: { message: "검색 영역에서 ‘AI탭 열기’를 누르세요.", target: "#ai-open" },
      ask: { message: "‘인터넷 박물관에서는 무엇을 볼 수 있나요?’를 선택하세요.", target: "#ai-question" },
      follow: { message: "미션 진행 중. 첫 답변을 읽고 ‘사진 공유를 체험하려면 어느 시대로 가나요?’를 선택하세요.", target: "#ai-follow-question" },
      complete: { message: "2026년 미션 완료. 추천 후속 질문의 답변까지 확인했어요." }
    }
  };
  const directoryDescriptions = {
    stargazing: "별자리를 찾아보고 밤하늘 관측 계획을 나누는 가상의 모임입니다.",
    library: "도서 대출 방법과 독서 모임을 소개하는 가상의 도서관 안내입니다."
  };
  const badgeStoragePrefix = "k-web-archive:badges:v1:";
  const badgeEarnedValue = "1";
  const earnedBadges = new Set();

  const $views = $("[data-view]");
  const $navButtons = $(".main-nav [data-view-target]");
  const $eraCards = $("[data-era-select]");
  const $badgeCards = $(".badge-card");
  const $storageStatus = $(".storage-status");
  const $experiences = $("[data-experience-era]");
  const $guideStatus = $(".guide-status");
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
    if (event.matches) $conditionsPanel.finish();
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

  function restoreBadges() {
    try {
      const storage = window.localStorage;
      for (const eraId of Object.keys(missionGuides)) {
        if (storage.getItem(badgeStoragePrefix + eraId) === badgeEarnedValue) {
          earnedBadges.add(eraId);
        }
      }
    } catch {
      showStorageWarning();
    }
    renderCollection();
  }

  function awardBadge(eraId) {
    if (earnedBadges.has(eraId)) return "";

    earnedBadges.add(eraId);
    let newlyEarned = true;
    try {
      const storage = window.localStorage;
      const key = badgeStoragePrefix + eraId;
      if (storage.getItem(key) === badgeEarnedValue) {
        newlyEarned = false;
      } else {
        storage.setItem(key, badgeEarnedValue);
      }
    } catch {
      showStorageWarning();
    }
    renderCollection();
    return newlyEarned ? $badgeCards.filter('[data-era="' + eraId + '"]').find("h2").text() : "";
  }

  function showMissionStep(step, badgeName = "") {
    if (missionStep === step) return;

    missionStep = step;
    const instruction = missionGuides[activeEra]?.[step];
    const message = instruction?.message ?? "현재 수행할 수 있는 미션이 없습니다.";
    $guideStatus.text(badgeName ? `${message} ‘${badgeName}’ 배지를 획득했어요.` : message);
    $missionTargets.removeClass("mission-target");
    if (instruction?.target) {
      $missionTargets.filter(instruction.target).addClass("mission-target");
    }
  }

  function isMissionStep(eraId, ...steps) {
    return activeEra === eraId && steps.includes(missionStep);
  }

  function completeMission(resultTitle) {
    showMissionStep("complete", awardBadge(activeEra));
    $(resultTitle)[0].focus();
  }

  function resetDirectory() {
    $("#directory-open").attr("aria-expanded", "false").prop("disabled", false);
    $("#directory-list, #directory-detail").prop("hidden", true);
    $("#directory-detail-title, #directory-detail-copy").empty();
    $directoryEntries.prop("disabled", false);
  }

  function resetGuestbook() {
    $guestbookOpen.attr("aria-expanded", "false").prop("disabled", false);
    $("#minihome-welcome").prop("hidden", false);
    $guestbook.prop("hidden", true);
    $guestbookForm.prop("hidden", false);
    $guestbookMessage.val("").removeAttr("aria-invalid");
    $guestbookError.empty();
    $guestbookEntry.prop("hidden", true).find("p").empty();
  }

  function resetStory() {
    $("#story-open").prop("hidden", false);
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
    $("#guide-context").text(eraContexts[eraId]);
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

  $("#directory-open").on("click", function () {
    if (!isMissionStep("1999", "open")) return;

    $("#directory-list").prop("hidden", false);
    $(this).attr("aria-expanded", "true").prop("disabled", true);
    showMissionStep("choose");
    $("#directory-goal")[0].focus();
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
    }
  });

  $guestbookOpen.on("click", function () {
    if (!isMissionStep("2005", "open")) return;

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

    $(this).prop("hidden", true);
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
    $("#story-post").prop("hidden", false);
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
