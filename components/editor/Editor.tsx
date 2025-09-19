// components/Editor.tsx
"use client";

import React from "react";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import ToolbarPlugin from "./plugins/ToolbarPlugin";
import Theme from "./plugins/Theme";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { ListNode, ListItemNode } from "@lexical/list";
import { ParagraphNode } from "lexical";
import { LinkNode } from "@lexical/link";
import { CodeNode } from "@lexical/code";

const initialConfig = {
  namespace: "MyDarkEditor",
  theme: Theme,
  onError(error: Error) {
    console.error(error);
  },
  nodes: [
    HeadingNode,
    QuoteNode,
    ListNode,
    ListItemNode,
    ParagraphNode,
    LinkNode,
    CodeNode,
  ],
};

export default function Editor() {
  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="bg-[#090E13] p-4 rounded-md w-full mx-auto">
        <ToolbarPlugin />
        <div className="editor-inner bg-[#181d24] rounded-md p-3 min-h-[300px]">
          <RichTextPlugin
            contentEditable={
              <ContentEditable className="editor-input min-h-[220px] w-full outline-none bg-transparent text-white" />
            }
            placeholder={
              <div className="text-gray-400">Enter some text...</div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>

        <div className="mt-3 flex gap-2">
          <HistoryPlugin />
          <AutoFocusPlugin />
        </div>
      </div>
    </LexicalComposer>
  );
}
