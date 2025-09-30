//FYI: https://github.com/Tencent/puerts/blob/master/doc/unity/manual.md

import { FairyEditor, FairyGUI } from 'csharp';

const App = FairyEditor.App;

//继承FairyEditor.View.PluginInspector后，经过tsc main.ts编译后的main.js会报错，这里就直接用js编程
class ComBasicPlugin extends FairyEditor.View.PluginInspector {
    constructor() {
        super();
        this.panel = FairyGUI.UIPackage.CreateObject("Extend", "ComponentBasic").asCom;
        // this.btnCopy = this.panel.GetChild("btnCopy").asButton;
        // this.btnPaste = this.panel.GetChild("btnPaste").asButton;
        this.updateAction = () => { return this.updateUI(); };
    }
    onBtnCopyClick() {
    }
    onBtnPasteClick() {
    }
    updateUI() {
        if (this.panel.parent.GetChild("basic") == null)
            return false;
        let basic = this.panel.parent.GetChild('basic').asCom;
        if (basic == null)
            return false;
        //自定义名称扩展
        // this.btnPaste.grayed = this.copyData == null;
        // this.btnPaste.touchable = this.copyData != null;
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

function onDestroy() {
    //do cleanup here
}

export { onDestroy };