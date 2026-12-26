import { html, nothing } from "lit";
import BaseToolConfig from "./base_tool_config.js";
import PenTool from "../../../../../editor/tools/toolset/pen_tool.js";

class PenToolConfig extends BaseToolConfig {
  static styles = [
    BaseToolConfig.styles
  ];

  static properties = {
    size: {},
    shape: {},
    mirror: {},
    camo: {},
    blend: {},
  }

  constructor(config, mobile = false) {
    super(config, {
      size: {
        type: "select", number: true,
        options: [{icon: "size-1", value: 1}, {icon: "size-2", value: 2}, {icon: "size-3", value: 3}]
      },
      shape: {
        type: "select",
        options: [{icon: "square", value: "square"}, {icon: "circle", value: "circle"}],
      },
      mirror: {type: "toggle", icon: "mirror", title: "Espejo\nRepite el trazo en el otro lado de la skin"},
      camo: {type: "toggle", icon: "camo", title: "Camuflaje\nAclara y oscurece al azar el color actual"},
      blend: {type: "toggle", icon: "blend", title: "Mezcla\nElige al azar colores de la paleta de mezcla"},
    }, mobile);
    this.tool = new PenTool(config);
  }

  renderDesktop() {
    return html`
      <div id="main">
        <h2>Pincel</h2>
        <div class="group">
          <div>
            <p class="title">Tamaño</p>
            ${this._sizeControl()}
          </div>
          <div>
            <p class="title">Forma</p>
            ${this._shapeControl()}
          </div>
        </div>
        <div>
          <p class="title">Efectos</p>
          <div class="group-sm">
            ${this._mirrorControl()}
            ${this._camoControl()}
            ${this._blendControl()}
          </div>
        </div>
        <p class="description">${this.tool.properties.description}</p>
      </div>
    `;
  }

  renderMobile() {
    return html`
      <div id="main-mobile" class="group">
        <div>
          <p class="title">Efectos</p>
          <div class="group-sm">
            ${this._mirrorControl()}
            ${this._camoControl()}
            ${this._blendControl()}
          </div>
        </div>
        <div>
          <p class="title">Tamaño</p>
          ${this._sizeControl()}
        </div>
        <div>
          <p class="title">Forma</p>
          ${this._shapeControl()}
        </div>
      </div>
    `;
  };
}

customElements.define("ncrs-pen-tool-config", PenToolConfig);

export default PenToolConfig;
