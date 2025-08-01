import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  let disposable = vscode.commands.registerCommand('extension.countChars', () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showInformationMessage('No active editor');
      return;
    }

    const selection = editor.selection;
    const text = editor.document.getText(selection);

    if (text.length === 0) {
      vscode.window.showInformationMessage('No text selected');
      return;
    }

    const regex = /[а-яА-ЯёЁ]/g;
    const matches = [...text.matchAll(regex)];

    if (matches.length === 0) {
      vscode.window.showInformationMessage('No Cyrillic characters found');
      return;
    }

    const startOffset = editor.document.offsetAt(selection.start);
    const ranges: vscode.Range[] = matches.map(match => {
      const relativeIndex = match.index ?? 0;
      const absoluteOffset = startOffset + relativeIndex;
      const startPos = editor.document.positionAt(absoluteOffset);
      const endPos = editor.document.positionAt(absoluteOffset + 1);
      return new vscode.Range(startPos, endPos);
    });

    const decorationType = vscode.window.createTextEditorDecorationType({
      backgroundColor: 'rgba(255,255,0,0.5)'
    });

    editor.setDecorations(decorationType, ranges);

    setTimeout(() => {
      editor.setDecorations(decorationType, []);
      decorationType.dispose();
    }, 3000);

    vscode.window.showInformationMessage(`Total Cyrillic characters: ${matches.length}`);
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}