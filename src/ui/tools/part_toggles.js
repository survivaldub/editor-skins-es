import { css, html, LitElement } from "lit";
import { nonPolyfilledCtx } from "../../helpers.js";

const PART_UVS = {
  classic: {
    head: {base: [8, 8, 8, 8], overlay: [40, 8, 8, 8]},
    torso: {base: [20, 20, 8, 12], overlay: [20, 36, 8, 12]},
    arm_right: {base: [44, 20, 4, 12], overlay: [44, 36, 4, 12]},
    arm_left: {base: [36, 52, 4, 12], overlay: [52, 52, 4, 12]},
    leg_right: {base: [4, 20, 4, 12], overlay: [4, 36, 4, 12]},
    leg_left: {base: [20, 52, 4, 12], overlay: [4, 52, 4, 12]},
  },
  slim: {
    head: {base: [8, 8, 8, 8], overlay: [40, 8, 8, 8]},
    torso: {base: [20, 20, 8, 12], overlay: [20, 36, 8, 12]},
    arm_right: {base: [44, 20, 3, 12], overlay: [44, 36, 3, 12]},
    arm_left: {base: [36, 52, 3, 12], overlay: [52, 52, 3, 12]},
    leg_right: {base: [4, 20, 4, 12], overlay: [4, 36, 4, 12]},
    leg_left: {base: [20, 52, 4, 12], overlay: [4, 52, 4, 12]},
  },
};

class PartToggles extends LitElement {
  static properties = {
    _partImages: {state: true},
  }

  static styles = css`
    :host {
      display: block;
      --scale: 0.6;
      --gap: 0.25rem;
    }

    #parts {
      display: flex;
      flex-direction: column;
      align-items: center;
      image-rendering: pixelated;
      gap: var(--gap);
    }

    #parts > div {
      display: flex;
      justify-content: center;
      gap: var(--gap);
    }

    #parts ncrs-toggle {
      display: block;
      background-size: 100% 100%;
      background-repeat: no-repeat;
      outline: 1px solid rgba(255, 255, 255, 0.4);
      border-radius: 2px;
      transition: filter 0.2s ease, outline-color 0.2s ease;
      filter: brightness(45%) opacity(45%) grayscale(50%);
    }

    #parts ncrs-toggle:focus {
      outline: 2px solid #55b2ff;
    }

    #parts ncrs-toggle[toggled] {
      filter: brightness(100%) opacity(100%) grayscale(0%);
      outline: 1px solid #ffffff;
    }

    #parts ncrs-toggle::part(button) {
      width: 100%;
      height: 100%;
    }

    #toggle-head {
      width: calc(32px * var(--scale));
      height: calc(32px * var(--scale));
    }

    #toggle-rarm, #toggle-larm, #toggle-rleg, #toggle-lleg {
      width: calc(16px * var(--scale));
      height: calc(48px * var(--scale));
    }

    #toggle-torso {
      width: calc(32px * var(--scale));
      height: calc(48px * var(--scale));
    }
  `

  constructor(editor) {
    super();
    
    this.editor = editor;
    this.isShift = false;
    this._partImages = {};
    this._defaultSteveImg = null;

    this._loadDefaultSkinImage();
    this._setupEvents();
  }

  firstUpdated() {
    this._updatePartPreviews();
  }

  render() {
    const toggled = this.editor.config.get("partVisibility", {
      head: true,
      arm_right: true,
      torso: true,
      arm_left: true,
      leg_right: true,
      leg_left: true,
    });
    const images = this._partImages || {};

    return html`
      <div id="parts">
        <ncrs-toggle 
          id="toggle-head" 
          title="Toggle head.\nShift + click to toggle only head" 
          style=${images.head ? `background-image: url(${images.head})` : ""} 
          ?toggled=${toggled.head} 
          @toggle=${this._toggleHeadPart}
        ></ncrs-toggle>

        <div>
          <ncrs-toggle 
            id="toggle-rarm" 
            title="Toggle right arm.\nShift + click to toggle only right arm" 
            style=${images.arm_right ? `background-image: url(${images.arm_right})` : ""} 
            ?toggled=${toggled.arm_right} 
            @toggle=${this._toggleRArmPart}
          ></ncrs-toggle>
          <ncrs-toggle 
            id="toggle-torso" 
            title="Toggle torso.\nShift + click to toggle only torso" 
            style=${images.torso ? `background-image: url(${images.torso})` : ""} 
            ?toggled=${toggled.torso} 
            @toggle=${this._toggleTorsoPart}
          ></ncrs-toggle>
          <ncrs-toggle 
            id="toggle-larm" 
            title="Toggle left arm.\nShift + click to toggle only left arm" 
            style=${images.arm_left ? `background-image: url(${images.arm_left})` : ""} 
            ?toggled=${toggled.arm_left} 
            @toggle=${this._toggleLArmPart}
          ></ncrs-toggle>
        </div>

        <div>
          <ncrs-toggle 
            id="toggle-rleg" 
            title="Toggle right leg.\nShift + click to toggle only right leg" 
            style=${images.leg_right ? `background-image: url(${images.leg_right})` : ""} 
            ?toggled=${toggled.leg_right} 
            @toggle=${this._toggleRLegPart}
          ></ncrs-toggle>
          <ncrs-toggle 
            id="toggle-lleg" 
            title="Toggle left leg.\nShift + click to toggle only left leg" 
            style=${images.leg_left ? `background-image: url(${images.leg_left})` : ""} 
            ?toggled=${toggled.leg_left} 
            @toggle=${this._toggleLLegPart}
          ></ncrs-toggle>
        </div>
      </div>
    `
  }

  _loadDefaultSkinImage() {
    const image = new Image();
    image.crossOrigin = "anonymous";

    image.onload = () => {
      this._defaultSteveImg = image;
      this._updatePartPreviews();
    };

    image.src = "/skins/steve.png";
  }

  _updatePartPreviews() {
    try {
      const variant = this.editor.getVariant() || "classic";
      const uvs = PART_UVS[variant] || PART_UVS.classic;

      let source = null;

      if (this.editor.layers && typeof this.editor.layers.render == "function") {
        source = this.editor.layers.render();
      }

      if (!source && this._defaultSteveImg) {
        source = this._defaultSteveImg;
      }

      if (!source) return;

      const images = {};

      ["head", "torso", "arm_right", "arm_left", "leg_right", "leg_left"].forEach(part => {
        const uv = uvs[part];
        if (!uv) return;

        const width = uv.base[2];
        const height = uv.base[3];

        const canvas = document.createElement("canvas");
        canvas.width = width * 4;
        canvas.height = height * 4;

        const ctx = nonPolyfilledCtx(canvas.getContext("2d"));
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(source, ...uv.base, 0, 0, canvas.width, canvas.height);
        ctx.drawImage(source, ...uv.overlay, 0, 0, canvas.width, canvas.height);

        images[part] = canvas.toDataURL();
      });

      this._partImages = images;
    } catch (error) {
      console.error("Error updating part previews:", error);
    }
  }

  _toggleHeadPart(event) {
    if (this.isShift){
    this.toggleOnly("head");
    } else {
      this.editor.setPartVisible("head", event.detail);
    }
  }

  _toggleRArmPart(event) {
    if (this.isShift){
    this.toggleOnly("arm_right");
    } else {
      this.editor.setPartVisible("arm_right", event.detail);
    }
  }

  _toggleTorsoPart(event) {
    if (this.isShift){
    this.toggleOnly("torso");
    } else {
      this.editor.setPartVisible("torso", event.detail);
    }
  }

  _toggleLArmPart(event) {
    if (this.isShift){
    this.toggleOnly("arm_left");
    } else {
      this.editor.setPartVisible("arm_left", event.detail);
    }
  }

  _toggleRLegPart(event) {
    if (this.isShift){
    this.toggleOnly("leg_right");
    } else {
      this.editor.setPartVisible("leg_right", event.detail);
    }
  }

  _toggleLLegPart(event) {
    if (this.isShift){
      this.toggleOnly("leg_left");
    } else {
      this.editor.setPartVisible("leg_left", event.detail);
    }
  }

  toggleOnly(part) {
    const toggleHead = this.shadowRoot.getElementById("toggle-head");
    const toggleRArm = this.shadowRoot.getElementById("toggle-rarm");
    const toggleTorso = this.shadowRoot.getElementById("toggle-torso");
    const toggleLArm = this.shadowRoot.getElementById("toggle-larm");
    const toggleRLeg = this.shadowRoot.getElementById("toggle-rleg");
    const toggleLLeg = this.shadowRoot.getElementById("toggle-lleg");

    const partVisibility = this.editor.config.get("partVisibility", {});

    let isOnlyPart = this.defaultToTrue(partVisibility[part]);
    isOnlyPart = part != "head" ? isOnlyPart && !this.defaultToTrue(partVisibility["head"]) : isOnlyPart;
    isOnlyPart = part != "arm_right" ? isOnlyPart && !this.defaultToTrue(partVisibility["arm_right"]) : isOnlyPart;
    isOnlyPart = part != "torso" ? isOnlyPart && !this.defaultToTrue(partVisibility["torso"]) : isOnlyPart;
    isOnlyPart = part != "arm_left" ? isOnlyPart && !this.defaultToTrue(partVisibility["arm_left"]) : isOnlyPart;
    isOnlyPart = part != "leg_right" ? isOnlyPart && !this.defaultToTrue(partVisibility["leg_right"]) : isOnlyPart;
    isOnlyPart = part != "leg_left" ? isOnlyPart && !this.defaultToTrue(partVisibility["leg_left"]) : isOnlyPart;
    if (isOnlyPart) {
      this.editor.setPartVisible("head", true);
      this.editor.setPartVisible("arm_right", true);
      this.editor.setPartVisible("torso", true);
      this.editor.setPartVisible("arm_left", true);
      this.editor.setPartVisible("leg_right", true);
      this.editor.setPartVisible("leg_left", true);
      toggleHead.setAttribute("toggled", "");
      toggleRArm.setAttribute("toggled", "");
      toggleTorso.setAttribute("toggled", "");
      toggleLArm.setAttribute("toggled", "");
      toggleRLeg.setAttribute("toggled", "");
      toggleLLeg.setAttribute("toggled", "");

    } else {
      this.editor.setPartVisible("head", part == "head");
      this.editor.setPartVisible("arm_right", part == "arm_right");
      this.editor.setPartVisible("torso", part == "torso");
      this.editor.setPartVisible("arm_left", part == "arm_left");
      this.editor.setPartVisible("leg_right", part == "leg_right");
      this.editor.setPartVisible("leg_left", part == "leg_left");
      toggleHead.removeAttribute("toggled");
      toggleRArm.removeAttribute("toggled");
      toggleTorso.removeAttribute("toggled");
      toggleLArm.removeAttribute("toggled");
      toggleRLeg.removeAttribute("toggled");
      toggleLLeg.removeAttribute("toggled");
      if (part == "head") {toggleHead.setAttribute("toggled", "");}
      if (part == "arm_right") {toggleRArm.setAttribute("toggled", "");}
      if (part == "torso") {toggleTorso.setAttribute("toggled", "");}
      if (part == "arm_left") {toggleLArm.setAttribute("toggled", "");}
      if (part == "leg_right") {toggleRLeg.setAttribute("toggled", "");}
      if (part == "leg_left") {toggleLLeg.setAttribute("toggled", "");}
    }
  }

  defaultToTrue(value) {
    return value == null ? true : value;
  }

  _setupEvents() {
    document.addEventListener("keydown", event => {
      if (event.key == "Shift") {
        this.isShift = true;
      }
    });
    document.addEventListener("keyup", event => {
      if (event.key == "Shift") {
        this.isShift = false;
      }
    });

    if (this.editor) {
      this.editor.addEventListener("render", () => {
        this._updatePartPreviews();
      });

      this.editor.project.addEventListener("variant-change", () => {
        this._updatePartPreviews();
      });
    }
  }
}

customElements.define("ncrs-tools-part-toggles", PartToggles)

export default PartToggles;