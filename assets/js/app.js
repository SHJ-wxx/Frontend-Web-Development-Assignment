$(function () {
  const eraContexts = {
    "1999": "야후코리아는 웹사이트 링크를 주제별로 묶은 디렉터리를 제공했습니다. 이용자는 관심 있는 분류를 따라 사이트를 찾을 수 있었습니다.",
    "2005": "싸이월드 미니홈피의 방명록은 방문자가 짧은 글로 인사와 안부를 남기던 공간이었습니다.",
    "2014": "카카오스토리는 사진과 글로 일상을 공유하는 모바일 SNS였습니다. 2014년 초에 앱 2.0이 공개됐습니다.",
    "2026": "네이버 AI탭은 검색창에서 진입하는 대화형 검색 서비스입니다. 답변을 읽고 후속 질문으로 탐색을 이어갈 수 있습니다."
  };
  const greeting = "안녕하세요!";
  const missionGuides = {
    "2005": {
      open: { message: "미니홈피에서 ‘방명록’을 여세요.", target: "#guestbook-open" },
      write: { message: `인사말 칸에 ‘${greeting}’를 입력하세요.`, target: "#guestbook-message" },
      register: { message: "‘등록’을 눌러 인사를 남기세요.", target: "#guestbook-submit" },
      complete: { message: "2005년 미션 완료. 방명록에 인사를 남겼어요." }
    }
  };

  const $views = $("[data-view]");
  const $navButtons = $(".main-nav [data-view-target]");
  const $eraCards = $("[data-era-select]");
  const $experiences = $("[data-experience-era]");
  const $guideStatus = $(".guide-status");
  const $missionTargets = $("[data-mission-target]");
  const $guestbookOpen = $("#guestbook-open");
  const $guestbook = $("#guestbook");
  const $guestbookForm = $("#guestbook-form");
  const $guestbookMessage = $("#guestbook-message");
  const $guestbookError = $("#guestbook-error");
  const $guestbookEntry = $("#guestbook-entry");
  let activeGuide = null;
  let missionStep = null;

  function showMissionStep(step) {
    if (missionStep === step) return;

    missionStep = step;
    const instruction = activeGuide?.[step];
    $guideStatus.text(instruction?.message ?? "현재 수행할 수 있는 미션이 없습니다.");
    $missionTargets.removeClass("mission-target");
    if (instruction?.target) {
      $missionTargets.filter(instruction.target).addClass("mission-target");
    }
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

  function showView(viewId, focusId) {
    const $view = $views.filter("#" + viewId);
    $views.not($view).prop("hidden", true);
    $view.prop("hidden", false);
    if (viewId !== "experience-view" && activeGuide) {
      resetGuestbook();
      activeGuide = null;
      showMissionStep(null);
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
    activeGuide = missionGuides[eraId];

    $("#experience-year").text(eraId);
    $("#experience-title").text($card.find(".era-name").text());
    $("#experience-summary").text($card.find(".era-summary").text());
    $("#experience-art").attr("data-era", eraId);
    $("#guide-context").text(eraContexts[eraId]);
    $("#experience-preview").prop("hidden", $experience.length > 0);
    $experiences.not($experience).prop("hidden", true);
    $experience.prop("hidden", false);
    $(".experience-grid").toggleClass("has-mission", Boolean(activeGuide));
    showMissionStep(activeGuide ? "open" : null);

    showView("experience-view", "experience-title");
  }

  $eraCards.on("click", function () {
    enterExperience($(this).attr("data-era"));
  });

  $guestbookOpen.on("click", function () {
    if (missionStep !== "open") return;

    $("#minihome-welcome").prop("hidden", true);
    $guestbook.prop("hidden", false);
    $guestbookOpen.attr("aria-expanded", "true").prop("disabled", true);
    showMissionStep("write");
    $guestbookMessage[0].focus();
  });

  $guestbookMessage.on("input", function () {
    if (missionStep !== "write" && missionStep !== "register") return;

    $guestbookMessage.removeAttr("aria-invalid");
    $guestbookError.empty();
    showMissionStep($guestbookMessage.val().trim() === greeting ? "register" : "write");
  });

  $guestbookForm.on("submit", function (event) {
    event.preventDefault();
    if (missionStep !== "write" && missionStep !== "register") return;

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

    showMissionStep("complete");
    $guestbookMessage.val("");
    $guestbookForm.prop("hidden", true);
    $guestbookEntry.prop("hidden", false).find("p").text(greeting);
    $("#guestbook-entry-title")[0].focus();
  });

  $("[data-view-target]").on("click", function () {
    const $button = $(this);
    showView($button.attr("data-view-target"), $button.attr("data-focus-target"));
  });
});
