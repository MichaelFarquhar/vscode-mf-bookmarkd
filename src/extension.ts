// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";

class MyListViewProvider implements vscode.WebviewViewProvider {
  public static readonly viewType = "bookmarkView";

  constructor(private readonly context: vscode.ExtensionContext) {}

  resolveWebviewView(
    webviewView: vscode.WebviewView,
    _context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken,
  ) {
    webviewView.webview.options = {
      enableScripts: true,
    };

    webviewView.webview.html = this.getHtmlForWebview(webviewView.webview);
  }

  private getHtmlForWebview(webview: vscode.Webview): string {
    // For now, just a stub where you’ll build your list UI
    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>My List</title>
      </head>
      <body>
        <h1>My Custom List</h1>
        <ul id="items"></ul>
        <input id="newItem" />
        <button id="addButton">Add</button>
        <script>
          const vscode = acquireVsCodeApi();
          const list = document.getElementById('items');
          const input = document.getElementById('newItem');
          const btn = document.getElementById('addButton');

          btn.addEventListener('click', () => {
            const text = input.value.trim();
            if (!text) return;
            const li = document.createElement('li');
            li.textContent = text;
            list.appendChild(li);
            input.value = '';
          });
        </script>
      </body>
      </html>
    `;
  }
}

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  // Use the console to output diagnostic information (console.log) and errors (console.error)
  // This line of code will only be executed once when your extension is activated
  console.log('Congratulations, your extension "mf-bookmarkd" is now active!');

  const provider = new MyListViewProvider(context);

  // The command has been defined in the package.json file
  // Now provide the implementation of the command with registerCommand
  // The commandId parameter must match the command field in package.json
  const disposable = vscode.commands.registerCommand("mf-bookmarkd.helloWorld", () => {
    // The code you place here will be executed every time your command is executed
    // Display a message box to the user
    vscode.window.showInformationMessage("Hello World from mf-bookmarkd!");
  });

  context.subscriptions.push(disposable);
  context.subscriptions.push(vscode.window.registerWebviewViewProvider(MyListViewProvider.viewType, provider));
}

// This method is called when your extension is deactivated
export function deactivate() {}
