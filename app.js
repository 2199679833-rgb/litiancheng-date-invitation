const card = document.querySelector('#card');
const progress = document.querySelector('#progress');
const liveStatus = document.querySelector('#liveStatus');
const { formatDate, buildShareText, clamp } = window.DateInvitationCore;

const foods = [
  { emoji: '🍕', name: '披萨' },
  { emoji: '🍣', name: '寿司' },
  { emoji: '🍲', name: '火锅' },
  { emoji: '🍖', name: '烤肉' },
  { emoji: '🥟', name: '早茶' },
  { emoji: '🍜', name: '拉面' },
  { emoji: '🌶️', name: '麻辣烫' },
  { emoji: '🦞', name: '小龙虾' },
  { emoji: '🍢', name: '烧烤' },
  { emoji: '🍌', name: '其他' },
];

const state = {
  step: 0,
  date: getDateValue(1),
  time: '17:00',
  food: '火锅',
  noCount: 0,
};

const noLabels = ['再想想嘛 🥺', '点不到我 😌', '真的不要？ 😭', '给个机会嘛 🌹'];

function getDateValue(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function setStep(step) {
  state.step = step;
  render();
}

function render() {
  card.className = 'invitation-card';

  if (state.step === 0) renderInvite();
  if (state.step === 1) renderSurprise();
  if (state.step === 2) renderSchedule();
  if (state.step === 3) renderFood();
  if (state.step === 4) renderFinal();

  renderProgress();
  card.classList.remove('is-entering');
  requestAnimationFrame(() => card.classList.add('is-entering'));
}

function avatarMarkup() {
  return `
    <div class="avatar-sticker">
      <span class="tape" aria-hidden="true"></span>
      <img class="avatar" src="assets/dog-avatar.png" alt="开心的法国斗牛犬" />
    </div>
  `;
}

function renderInvite() {
  card.innerHTML = `
    ${avatarMarkup()}
    <h1 class="title"><span aria-hidden="true">✿</span> 可以和我一起<br />约会嘛？！ <span aria-hidden="true">✿</span></h1>
    <p class="subtitle">系统检测到：对方已经紧张到开始写网页了。</p>
    <div class="actions" id="inviteActions">
      <button class="comic-button primary" id="yesButton" type="button">愿意 ❤</button>
      <button class="comic-button no-button" id="noButton" type="button">不要 🤔</button>
    </div>
  `;

  card.querySelector('#yesButton').addEventListener('click', () => setStep(1));
  const noButton = card.querySelector('#noButton');
  noButton.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') dodgeNoButton(event);
  });
  noButton.addEventListener('click', dodgeNoButton);
}

function dodgeNoButton(event) {
  event.preventDefault();
  const button = event.currentTarget;
  const actionArea = button.closest('.actions');
  const buttonRect = button.getBoundingClientRect();
  const areaRect = actionArea.getBoundingClientRect();
  const previousX = Number(button.dataset.x || 0);
  const previousY = Number(button.dataset.y || 0);
  const baseLeft = buttonRect.left - previousX;
  const baseTop = buttonRect.top - previousY;
  const inset = 4;

  state.noCount += 1;
  const direction = state.noCount % 2 === 0 ? -1 : 1;
  const desiredX = direction * Math.min(74, 24 + state.noCount * 11);
  const desiredY = state.noCount % 3 === 0 ? -20 : 18;
  const x = clamp(
    desiredX,
    areaRect.left + inset - baseLeft,
    areaRect.right - inset - baseLeft - buttonRect.width,
  );
  const y = clamp(
    desiredY,
    areaRect.top + inset - baseTop,
    areaRect.bottom - inset - baseTop - buttonRect.height,
  );

  button.dataset.x = String(x);
  button.dataset.y = String(y);
  button.style.translate = `${x}px ${y}px`;
  button.textContent = noLabels[(state.noCount - 1) % noLabels.length];
  liveStatus.textContent = '“不要”按钮又躲开了';
}

function renderSurprise() {
  card.innerHTML = `
    <div class="icon-sticker surprise-icon" aria-hidden="true">🥜</div>
    <p class="step-note">等等，剧情和预想的不一样</p>
    <h1 class="title compact">你真的点了愿意？？ 😭</h1>
    <p class="subtitle">我都已经准备好被你点“不要”了。</p>
    <button class="comic-button primary wide single-action" id="continueButton" type="button">好啦好啦，继续 →</button>
  `;

  card.querySelector('#continueButton').addEventListener('click', () => setStep(2));
}

function renderSchedule() {
  card.innerHTML = `
    <div class="icon-sticker calendar-icon" aria-hidden="true">📅</div>
    <p class="step-note">先把见面的时间圈起来</p>
    <h1 class="title compact">所以...你什么时候有空？ 😉</h1>
    <form class="form-stack" id="scheduleForm">
      <div class="field">
        <label for="dateInput">选一天 🌹</label>
        <input id="dateInput" name="date" type="date" min="${getDateValue()}" value="${state.date}" required />
      </div>
      <div class="field">
        <label for="timeInput">几点呢？ 💗</label>
        <input id="timeInput" name="time" type="time" value="${state.time}" required />
      </div>
      <button class="comic-button primary wide" type="submit">确定时间 ❤</button>
    </form>
  `;

  card.querySelector('#scheduleForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    state.date = formData.get('date');
    state.time = formData.get('time');
    setStep(3);
  });
}

function renderFood() {
  card.classList.add('food-card');
  card.innerHTML = `
    <p class="step-note">最后一个重要问题</p>
    <h1 class="title compact">我们吃点什么？ 🍽️</h1>
    <p class="subtitle">挑一个今天的约会氛围。</p>
    <div class="food-grid" role="group" aria-label="选择约会餐食">
      ${foods
        .map(
          (food) => `
            <button class="food-option${food.name === state.food ? ' selected' : ''}" data-food="${food.name}" type="button" aria-pressed="${food.name === state.food}">
              <span class="food-emoji" aria-hidden="true">${food.emoji}</span>
              <span class="food-name">${food.name}</span>
            </button>
          `,
        )
        .join('')}
    </div>
  `;

  card.querySelectorAll('.food-option').forEach((button) => {
    button.addEventListener('click', () => {
      state.food = button.dataset.food;
      card.querySelectorAll('.food-option').forEach((option) => {
        const selected = option === button;
        option.classList.toggle('selected', selected);
        option.setAttribute('aria-pressed', String(selected));
      });
      window.setTimeout(() => setStep(4), 260);
    });
  });
}

function renderFinal() {
  card.classList.add('final-card');
  const formattedDate = formatDate(state.date);
  card.innerHTML = `
    ${avatarMarkup()}
    <p class="step-note">约会计划已写进手帐</p>
    <h1 class="title compact">真开心你没有拒绝～<br />我会准时来接你！</h1>
    <p class="subtitle">${formattedDate} ${state.time}，我们去吃${state.food}。带好胃口，我带好路线。</p>
    <dl class="summary-list" aria-label="约会安排">
      <div class="summary-row">
        <dt>DATE</dt>
        <dd>${formattedDate}</dd>
      </div>
      <div class="summary-row">
        <dt>TIME</dt>
        <dd>${state.time}</dd>
      </div>
      <div class="summary-row highlight">
        <dt>MENU</dt>
        <dd>${state.food}</dd>
      </div>
    </dl>
    <div class="final-actions">
      <button class="comic-button primary wide" id="shareButton" type="button">分享给邀请人 ↗</button>
      <button class="text-button" id="restartButton" type="button">↺ 重新选择</button>
    </div>
    <p id="shareStatus" class="share-status" role="status"></p>
    <div id="manualCopyArea" class="manual-copy" hidden>
      <label for="manualCopyText">长按并复制下面的安排</label>
      <textarea id="manualCopyText" readonly></textarea>
    </div>
  `;

  card.querySelector('#shareButton').addEventListener('click', sharePlan);
  card.querySelector('#restartButton').addEventListener('click', restartInvitation);
}

async function sharePlan() {
  const text = buildShareText(state);

  if (navigator.share) {
    try {
      await navigator.share({ title: '我们的约会安排', text });
      setShareStatus('分享菜单已打开');
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }

  const copied = await copyText(text);
  if (copied) {
    setShareStatus('安排已复制，发给邀请人吧 ❤');
  } else {
    const manualArea = card.querySelector('#manualCopyArea');
    const manualText = card.querySelector('#manualCopyText');
    manualText.value = text;
    manualArea.hidden = false;
    manualText.focus();
    manualText.select();
    setShareStatus('请长按下方安排手动复制');
  }
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      // Direct file pages often block Clipboard API; use the local fallback below.
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.className = 'copy-helper';
  document.body.append(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch (error) {
    copied = false;
  }

  textarea.remove();
  return copied;
}

function setShareStatus(message) {
  const status = card.querySelector('#shareStatus');
  if (status) status.textContent = message;
  liveStatus.textContent = message;
}

function restartInvitation() {
  state.step = 2;
  state.noCount = 0;
  render();
}

function renderProgress() {
  progress.innerHTML = Array.from({ length: 5 }, (_, index) => {
    const isDone = index <= state.step;
    return `<span class="${isDone ? 'done' : ''}" aria-hidden="true">${isDone ? '♥' : '○'}</span>`;
  }).join('');
  progress.setAttribute('aria-label', `约会邀请进度：第 ${state.step + 1} 步，共 5 步`);
}

render();
