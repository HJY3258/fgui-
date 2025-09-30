'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
var csharp_1 = require("csharp");
var FairyEditor = csharp_1.FairyEditor;
var FairyGUI = csharp_1.FairyGUI;
const System = csharp_1.System;
const App = FairyEditor.App;
const puerts_1 = require("puerts");
App.pluginManager.LoadUIPackage(App.pluginManager.basePath + "/" + eval("__dirname") + '/Extend');

exports.BasicCopyData = void 0;
class BasicCopyData {
}
exports.BasicCopyData = BasicCopyData;

class ComBasicPlugin extends FairyEditor.View.PluginInspector {
    constructor() {
        super();
        this.panel = FairyGUI.UIPackage.CreateObject("Extend", "ComponentBasic").asCom;
        this.btnCopy = this.panel.GetChild("btnCopy").asButton;
        this.btnPaste = this.panel.GetChild("btnPaste").asButton;
        this.btnCopy.onClick.Add(this.onBtnCopyClick.bind(this));
        this.btnPaste.onClick.Add(this.onBtnPasteClick.bind(this));
        this.updateAction = () => { return this.updateUI(); };
    }

    onBtnCopyClick() {
        let comBasic = App.inspectorView.GetInspector("basic").panel;
        let data = new BasicCopyData();
        data.x = comBasic.GetChild("x").asLabel.GetTextField().text;
        data.y = comBasic.GetChild("y").asLabel.GetTextField().text;
        data.width = comBasic.GetChild("width").asLabel.GetTextField().text;
        data.height = comBasic.GetChild("height").asLabel.GetTextField().text;
        data.scaleX = comBasic.GetChild("scaleX").asLabel.GetTextField().text;
        data.scaleY = comBasic.GetChild("scaleY").asLabel.GetTextField().text;
        data.skewX = comBasic.GetChild("skewX").asLabel.GetTextField().text;
        data.skewY = comBasic.GetChild("skewY").asLabel.GetTextField().text;
        data.pivotX = comBasic.GetChild("pivotX").asLabel.GetTextField().text;
        data.pivotY = comBasic.GetChild("pivotY").asLabel.GetTextField().text;
        data.alpha = comBasic.GetChild("alpha").asLabel.GetTextField().text;
        data.rotation = comBasic.GetChild("rotation").asLabel.GetTextField().text;
        if (App.activeDoc.content.GetController("showRestrictSize")) {
            data.minWidth = comBasic.GetChild("minWidth").asLabel.GetTextField().text;
            data.maxWidth = comBasic.GetChild("maxWidth").asLabel.GetTextField().text;
            data.minHeight = comBasic.GetChild("minHeight").asLabel.GetTextField().text;
            data.maxHeight = comBasic.GetChild("maxHeight").asLabel.GetTextField().text;
        }
        data.useSourceSize = comBasic.GetChild("useSourceSize").asButton.selected;
        data.aspectLocked = comBasic.GetChild("aspectLocked").asButton.selected;
        data.anchor = comBasic.GetChild("anchor").asButton.selected;
        data.visible = !comBasic.GetChild("visible").asButton.selected;
        data.touchable = !comBasic.GetChild("touchable").asButton.selected;
        data.grayed = comBasic.GetChild("grayed").asButton.selected;
        this.copyData = data;
        this.btnPaste.grayed = false;
        this.btnPaste.touchable = true;
    }
    onBtnPasteClick() {
        if (this.copyData == null)
            return;
        let ListObject = (0, puerts_1.$generic)(System.Collections.Generic.List$1, FairyEditor.FObject);
        let List = new ListObject();
        List.AddRange(App.activeDoc.inspectingTargets);
        let count = List.Count;
        for (let index = 0; index < count; index++) {
            const obj = List.get_Item(index);
            obj.docElement.SetProperty("scaleX", this.copyData.scaleX.toString());
            obj.docElement.SetProperty("scaleY", this.copyData.scaleY.toString());
            obj.docElement.SetProperty("skewX", this.copyData.skewX.toString());
            obj.docElement.SetProperty("skewY", this.copyData.skewY.toString());
            obj.docElement.SetProperty("pivotX", this.copyData.pivotX.toString());
            obj.docElement.SetProperty("pivotY", this.copyData.pivotY.toString());
            obj.docElement.SetProperty("alpha", this.copyData.alpha.toString());
            obj.docElement.SetProperty("rotation", this.copyData.rotation.toString());
            if (App.activeDoc.content.GetController("showRestrictSize")) {
                obj.docElement.SetProperty("minWidth", this.copyData.minWidth.toString());
                obj.docElement.SetProperty("maxWidth", this.copyData.maxWidth.toString());
                obj.docElement.SetProperty("minHeight", this.copyData.minHeight.toString());
                obj.docElement.SetProperty("maxHeight", this.copyData.maxHeight.toString());
            }
            obj.docElement.SetProperty("visible", this.copyData.visible);
            obj.docElement.SetProperty("grayed", this.copyData.grayed);
            obj.docElement.SetProperty("touchable", this.copyData.touchable);
            obj.docElement.SetProperty("width", this.copyData.width.toString());
            obj.docElement.SetProperty("height", this.copyData.height.toString());
            obj.docElement.SetProperty("anchor", this.copyData.anchor);
            obj.docElement.SetProperty("x", this.copyData.x.toString());
            obj.docElement.SetProperty("y", this.copyData.y.toString());
        }
    }
    updateUI() {
        if (this.panel.parent.GetChild("basic") == null)
            return false;
        let basic = this.panel.parent.GetChild('basic').asCom;
        if (basic == null)
            return false;
        //自定义名称扩展
        this.btnPaste.grayed = this.copyData == null;
        this.btnPaste.touchable = this.copyData != null;
        let basicIndex = this.panel.parent.GetChildIndex(basic);
        let customIndex = this.panel.parent.GetChildIndex(this.panel);
        if (basicIndex == customIndex - 1)
            return true;
        let line = this.panel.parent.GetChildAt(customIndex - 1);
        this.panel.parent.SetChildIndex(this.panel, basicIndex + 1);
        if (line)
            line.visible = false;
        return true;
    }
}

// Register a inspector
App.inspectorView.AddInspector(() => new ComBasicPlugin(), "ComponentBasic", "");
//Condition to show it
App.docFactory.ConnectInspector("ComponentBasic", "", false, false);

App.docFactory.contextMenu.AddEventListener(App.docFactory.contextMenu.onPopup.type, function () {
    App.docFactory.contextMenu.SetItemEnabled("pasteRelease", !!this.curRelation && this.curDocId == App.activeDoc.panel.id);
    //打印名字
    // let ins = App.inspectorView.visibleInspectors;
    // for (let index = 0; index < ins.Count; index++) {
    //     const obj = ins.get_Item(index);
    //     console.log(obj.panel.name)
    // }
});

//右键
App.docFactory.contextMenu.AddItem("复制关联", "copyRelease", function () {
    let targets = App.activeDoc.inspectingTargets
    let target = targets.get_Item(0);
    this.curDocId = App.activeDoc.panel.id;
    this.curRelation = target.relations.Write();
});

App.docFactory.contextMenu.AddItem("批量粘贴关联", "pasteRelease", function () {
    let targets = App.activeDoc.inspectingTargets
    let count = targets.Count;
    for (let index = 0; index < count; index++) {
        const obj = targets.get_Item(index);
        obj.relations.Read(this.curRelation);
    }
    App.inspectorView.Refresh("relation");
});

function onDestroy() {
    App.docFactory.contextMenu.RemoveItem("copyRelease");
    App.docFactory.contextMenu.RemoveItem("pasteRelease");
    App.docFactory.contextMenu.RemoveEventListeners(App.docFactory.contextMenu.onPopup.type);
}
exports.onDestroy = onDestroy;