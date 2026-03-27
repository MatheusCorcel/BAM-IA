(function () {
  const nodes = window.MOBILE_SITEMAP_DATA || [];
  const cardLayer = document.getElementById("cardLayer");
  const connectorLayer = document.getElementById("connectorLayer");
  const workspace = document.getElementById("workspace");
  const workspaceViewport = document.getElementById("workspaceViewport");
  const cardTemplate = document.getElementById("nodeCardTemplate");

  if (!cardLayer || !connectorLayer || !workspace || !workspaceViewport || !cardTemplate) {
    return;
  }

  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const cardElements = new Map();
  const state = {
    activeId: null,
    pointerId: null,
    offsetX: 0,
    offsetY: 0,
    redrawScheduled: false,
  };

  function renderCards() {
    const fragment = document.createDocumentFragment();

    nodes.forEach((node) => {
      const cardFragment = cardTemplate.content.cloneNode(true);
      const card = cardFragment.querySelector(".node-card");
      const meta = cardFragment.querySelector(".node-card__meta");
      const title = cardFragment.querySelector(".node-card__title");
      const list = cardFragment.querySelector(".node-card__content");

      card.dataset.nodeId = node.id;
      card.classList.add(`level-${node.level}`);
      meta.textContent = node.code;
      title.textContent = node.title;

      node.content.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });

      positionCard(card, node);
      card.addEventListener("pointerdown", onPointerDown);

      cardElements.set(node.id, card);
      fragment.appendChild(card);
    });

    cardLayer.appendChild(fragment);
  }

  function positionCard(card, node) {
    card.style.left = `${node.x}px`;
    card.style.top = `${node.y}px`;
  }

  function pointerToWorkspace(event) {
    const rect = workspaceViewport.getBoundingClientRect();
    return {
      x: event.clientX - rect.left + workspaceViewport.scrollLeft,
      y: event.clientY - rect.top + workspaceViewport.scrollTop,
    };
  }

  function onPointerDown(event) {
    if (event.button !== 0) {
      return;
    }

    const card = event.currentTarget;
    const nodeId = card.dataset.nodeId;
    const node = nodesById.get(nodeId);

    if (!node) {
      return;
    }

    const pointer = pointerToWorkspace(event);
    state.activeId = nodeId;
    state.pointerId = event.pointerId;
    state.offsetX = pointer.x - node.x;
    state.offsetY = pointer.y - node.y;

    card.classList.add("is-dragging");
    card.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  function onPointerMove(event) {
    if (!state.activeId || event.pointerId !== state.pointerId) {
      return;
    }

    const node = nodesById.get(state.activeId);
    const card = cardElements.get(state.activeId);

    if (!node || !card) {
      return;
    }

    const pointer = pointerToWorkspace(event);
    const maxX = workspace.clientWidth - card.offsetWidth - 32;
    const maxY = workspace.clientHeight - card.offsetHeight - 32;

    node.x = clamp(pointer.x - state.offsetX, 24, maxX);
    node.y = clamp(pointer.y - state.offsetY, 24, maxY);
    positionCard(card, node);
    requestConnectorRedraw();
  }

  function onPointerUp(event) {
    if (!state.activeId || event.pointerId !== state.pointerId) {
      return;
    }

    const card = cardElements.get(state.activeId);
    if (card) {
      card.classList.remove("is-dragging");
      card.releasePointerCapture(event.pointerId);
    }

    state.activeId = null;
    state.pointerId = null;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function requestConnectorRedraw() {
    if (state.redrawScheduled) {
      return;
    }

    state.redrawScheduled = true;
    window.requestAnimationFrame(() => {
      state.redrawScheduled = false;
      drawConnectors();
    });
  }

  function drawConnectors() {
    const width = workspace.clientWidth;
    const height = workspace.clientHeight;
    connectorLayer.setAttribute("viewBox", `0 0 ${width} ${height}`);
    connectorLayer.setAttribute("width", width);
    connectorLayer.setAttribute("height", height);

    const pathMarkup = [];
    nodes.forEach((node) => {
      if (!node.parentId) {
        return;
      }

      const parentCard = cardElements.get(node.parentId);
      const childCard = cardElements.get(node.id);
      if (!parentCard || !childCard) {
        return;
      }

      const parentRect = getCardMetrics(parentCard);
      const childRect = getCardMetrics(childCard);
      const pathD = buildConnectorPath(parentRect, childRect);
      pathMarkup.push(`<path class="connector-path" d="${pathD}"></path>`);
    });

    connectorLayer.innerHTML = pathMarkup.join("");
  }

  function getCardMetrics(card) {
    return {
      left: card.offsetLeft,
      top: card.offsetTop,
      width: card.offsetWidth,
      height: card.offsetHeight,
      right: card.offsetLeft + card.offsetWidth,
      bottom: card.offsetTop + card.offsetHeight,
      centerX: card.offsetLeft + card.offsetWidth / 2,
      centerY: card.offsetTop + card.offsetHeight / 2,
    };
  }

  function buildConnectorPath(parentRect, childRect) {
    const verticalGap = childRect.top - parentRect.bottom;
    const horizontalGap = childRect.left - parentRect.right;
    const overlapX =
      childRect.left < parentRect.right && childRect.right > parentRect.left;

    if (verticalGap > 32 && overlapX) {
      const startX = parentRect.centerX;
      const startY = parentRect.bottom;
      const endX = childRect.centerX;
      const endY = childRect.top;
      const curve = Math.max(48, Math.min(160, verticalGap * 0.6));
      return [
        `M ${startX} ${startY}`,
        `C ${startX} ${startY + curve}, ${endX} ${endY - curve}, ${endX} ${endY}`,
      ].join(" ");
    }

    if (horizontalGap >= -12) {
      const startX = parentRect.right;
      const startY = parentRect.centerY;
      const endX = childRect.left;
      const endY = childRect.centerY;
      const curve = Math.max(48, Math.min(180, Math.abs(endX - startX) * 0.45));
      return [
        `M ${startX} ${startY}`,
        `C ${startX + curve} ${startY}, ${endX - curve} ${endY}, ${endX} ${endY}`,
      ].join(" ");
    }

    const startX = parentRect.centerX;
    const startY = parentRect.bottom;
    const endX = childRect.centerX;
    const endY = childRect.top;
    const curve = Math.max(48, Math.min(140, Math.abs(endY - startY) * 0.5));
    return [
      `M ${startX} ${startY}`,
      `C ${startX} ${startY + curve}, ${endX} ${endY - curve}, ${endX} ${endY}`,
    ].join(" ");
  }

  renderCards();
  drawConnectors();

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  window.addEventListener("resize", requestConnectorRedraw);
  workspaceViewport.addEventListener("scroll", requestConnectorRedraw, { passive: true });
})();
