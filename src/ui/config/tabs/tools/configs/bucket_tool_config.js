import { html, nothing } from "lit";
import BaseToolConfig from "./base_tool_config.js";
import BucketTool from "../../../../../editor/tools/toolset/bucket_tool.js";

class BucketToolConfig extends BaseToolConfig {
  static styles = [
    BaseToolConfig.styles
  ];

  static properties = {
    camo: {},
    blend: {},
    bucketErase: {},
    fillStyle: {},
  }

  constructor(config, mobile = false) {
    super(config, {
      camo: {type: "toggle", icon: "camo", title: "Camuflaje\nAclara y oscurece al azar el color actual"},
      blend: {type: "toggle", icon: "blend", title: "Mezcla\nElige al azar colores de la paleta de mezcla"},
      bucketErase: {type: "toggle", icon: "eraser", title: "Modo borrar"},
      fillStyle: {
        type: "select",
        options: [
          {
            icon: "fill-cube-connected",
            value: "fill-cube-connected",
            title: "Cubo, conectados (por defecto)\nRellena los píxeles conectados del mismo color en todas las caras del cubo"
          }, 
          {
            icon: "fill-face-connected",
            value: "fill-face-connected",
            title: "Cara, conectados\nRellena los píxeles conectados del mismo color en la cara"
          }, 
          {
            icon: "fill-cube-replace",
            value: "fill-cube-replace",
            title: "Cubo entero\nRellena todo el cubo con el color elegido"
          },
          {
            icon: "fill-face-replace",
            value: "fill-face-replace",
            title: "Cara entera\nRellena toda la cara con el color elegido"
          },
          {
            icon: "replace-color",
            value: "replace-color",
            title: "Reemplazar color\nCambia todos los píxeles del mismo color en toda la skin, sin tener en cuenta los límites"
          },
        ],
      },
    }, mobile);
    this.tool = new BucketTool(config);
  }

  renderDesktop() {
    return html`
      <div id="main">
        <h2>Cubo de Relleno</h2>
        <div class="group">
          <div>
            <p class="title">Efectos</p>
            <div class="group-sm">
              ${this._camoControl()}
              ${this._blendControl()}
              ${this._bucketEraseControl()}
            </div>
          </div>
        </div>
        <p class="title">Estilo de Relleno</p>
        <div>
          ${this._fillStyleControl()}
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
            ${this._camoControl()}
            ${this._blendControl()}
            ${this._bucketEraseControl()}
          </div>
        </div>
        <div>
          <p class="title">Estilo de Relleno</p>
          ${this._fillStyleControl()}
        </div>
      </div>
    `;
  }
}

customElements.define("ncrs-bucket-tool-config", BucketToolConfig);

export default BucketToolConfig;
