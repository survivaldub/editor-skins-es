import BrushBaseTool from "../brush_tool.js";

class PenTool extends BrushBaseTool {
  constructor(config) {
    super(config, {
      id: "pen",
      icon: "brush",
      name: "Pincel [B]",
      description: "Herramienta básica para dibujar.\nUsa el botón izquierdo del ratón para pintar y el derecho para borrar.",
      providesColor: true, // Whether or not drawing with this tool adds to recent colors.
      desktopLayout: true,
      mobileLayout: true,
    });
  }

  down(toolData) {
    const texture = toolData.texture;
    const part = toolData.parts[0];
    const point = toolData.getCoords();
    const color = toolData.button == 1 ? this._getColor : this._transparentColor;

    this.cursor = point;
    this.draw(texture, part, point, color, toolData.variant);

    return texture.toTexture();
  }

  move(toolData) {
    const texture = toolData.texture;
    const part = toolData.parts[0];
    const point = toolData.getCoords();
    const color = toolData.button == 1 ? this._getColor : this._transparentColor;
    this.draw(texture, part, point, color, toolData.variant);

    return texture.toTexture();
  }
}

export default PenTool;
