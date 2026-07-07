(() => {
  const api = window.quizApp;
  if (!api) return;

  const { chapters, questions, percent, progress, findQuestion } = api;
  const page = document.body.dataset.page;

  function setText(id, value) {
    const element = document.querySelector(id);
    if (element) element.textContent = value;
  }

  function renderOverview() {
    const total = questions.length;
    const stats = Object.values(progress.stats);
    const answered = stats.length;
    const correct = stats.filter((item) => item.lastCorrect).length;
    const mistakes = Object.keys(progress.mistakes).length;

    setText("#totalQuestions", total);
    setText("#answeredQuestions", answered);
    setText("#accuracyRate", percent(correct, answered));
    setText("#mistakeCount", mistakes);
  }

  function renderContinueCard() {
    const link = document.querySelector("#continuePractice");
    if (!link) return;

    const lastQuestion = findQuestion(progress.lastQuestionId) || questions[0];
    const label = lastQuestion
      ? `${lastQuestion.number}. ${lastQuestion.chapterTitle}`
      : "还没有开始";
    const title = lastQuestion
      ? `继续做到第 ${lastQuestion.number} 题`
      : "点击进入开始刷题";

    link.href = "practice.html?mode=sequential";
    setText("#continueLabel", label);
    setText("#continueTitle", title);
  }

  function renderChapterCards() {
    const container = document.querySelector("#chapterCards");
    if (!container) return;

    container.innerHTML = chapters
      .map((chapter) => {
        const practiced = chapter.questions.filter((question) => progress.stats[question.id]).length;
        const correct = chapter.questions.filter((question) => progress.stats[question.id]?.lastCorrect).length;
        return `
          <a class="feature-card" href="practice.html?mode=chapter&chapter=${encodeURIComponent(chapter.id)}">
            <span>${chapter.rangeText}</span>
            <strong>${chapter.title}</strong>
            <small>${practiced}/${chapter.questions.length} 已练 · 正确率 ${percent(correct, practiced)}</small>
          </a>
        `;
      })
      .join("");
  }

  function renderReviewList(selector, ids, emptyText) {
    const container = document.querySelector(selector);
    if (!container) return;

    if (!ids.length) {
      container.innerHTML = `<div class="empty-state">${emptyText}</div>`;
      return;
    }

    container.innerHTML = ids
      .map((id) => findQuestion(id))
      .filter(Boolean)
      .map((question) => {
        return `
          <a class="review-item" href="practice.html?mode=sequential&question=${question.id}">
            <span>${question.chapterTitle}</span>
            <strong>第 ${question.number} 题</strong>
            <p>${question.text}</p>
          </a>
        `;
      })
      .join("");
  }

  function renderStats() {
    const container = document.querySelector("#chapterStats");
    if (!container) return;

    container.innerHTML = chapters
      .map((chapter) => {
        const practiced = chapter.questions.filter((question) => progress.stats[question.id]).length;
        const correct = chapter.questions.filter((question) => progress.stats[question.id]?.lastCorrect).length;
        const mistakes = chapter.questions.filter((question) => progress.mistakes[question.id]).length;
        return `
          <a class="review-item" href="practice.html?mode=chapter&chapter=${encodeURIComponent(chapter.id)}">
            <span>${chapter.rangeText}</span>
            <strong>${chapter.title}</strong>
            <p>已练 ${practiced}/${chapter.questions.length} · 正确率 ${percent(correct, practiced)} · 错题 ${mistakes}</p>
          </a>
        `;
      })
      .join("");
  }

  renderOverview();

  if (page === "home") renderContinueCard();
  if (page === "chapters") renderChapterCards();
  if (page === "review") {
    renderReviewList("#mistakeList", Object.keys(progress.mistakes), "还没有错题，继续保持。");
    renderReviewList("#favoriteList", Object.keys(progress.favorites), "还没有收藏题目。");
  }
  if (page === "stats") renderStats();
})();
