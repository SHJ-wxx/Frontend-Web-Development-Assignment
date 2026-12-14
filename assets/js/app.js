$(function () {
  const eraContexts = {
    "1999": "야후코리아는 웹사이트 링크를 주제별로 묶은 디렉터리를 제공했습니다. 이용자는 관심 있는 분류를 따라 사이트를 찾을 수 있었습니다.",
    "2005": "싸이월드 미니홈피의 방명록은 방문자가 짧은 글로 인사와 안부를 남기던 공간이었습니다.",
    "2014": "카카오스토리는 사진과 글로 일상을 공유하는 모바일 SNS였습니다. 2014년 초에 앱 2.0이 공개됐습니다.",
    "2026": "네이버 AI탭은 검색창에서 진입하는 대화형 검색 서비스입니다. 답변을 읽고 후속 질문으로 탐색을 이어갈 수 있습니다."
  };

  const $views = $("[data-view]");
  const $navButtons = $(".main-nav [data-view-target]");

  function showView(viewId, focusId) {
    const $view = $views.filter("#" + viewId);
    $views.not($view).prop("hidden", true);
    $view.prop("hidden", false);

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

  $("[data-era-select]").on("click", function () {
    const $card = $(this);
    const year = $card.attr("data-era");
    const name = $card.find(".era-name").text();

    $("#experience-year").text(year);
    $("#experience-title").text(name);
    $("#experience-summary").text($card.find(".era-summary").text());
    $("#experience-art").attr("data-era", year);
    $("#guide-context").text(eraContexts[year]);

    showView("experience-view", "experience-title");
  });

  $("[data-view-target]").on("click", function () {
    const $button = $(this);
    showView($button.attr("data-view-target"), $button.attr("data-focus-target"));
  });
});
