/* eslint-disable @typescript-eslint/no-explicit-any */
// components/ToolbarPlugin.tsx
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { mergeRegister, $findMatchingParent } from "@lexical/utils";
import {
  $createParagraphNode,
  $getSelection,
  $isRangeSelection,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  FORMAT_ELEMENT_COMMAND,
  FORMAT_TEXT_COMMAND,
  REDO_COMMAND,
  SELECTION_CHANGE_COMMAND,
  UNDO_COMMAND,
  $isRootOrShadowRoot,
} from "lexical";
import {
  $createHeadingNode,
  $createQuoteNode,
  $isHeadingNode,
} from "@lexical/rich-text";
import { $setBlocksType } from "@lexical/selection";
import { ListNode } from "@lexical/list";
import { useSyncExternalStore } from "react";

import { TOGGLE_LINK_COMMAND } from "@lexical/link";
import { $createCodeNode } from "@lexical/code";
import { AlignCenter, AlignLeft, AlignRight, Bold, Code, Italic, Link, List, ListOrdered, Strikethrough, Underline } from "lucide-react";

const LowPriority = 1;

function Divider() {
  return <div className="w-px bg-gray-700 mx-2" />;
}

export default function ToolbarPlugin() {
  const [editor] = useLexicalComposerContext();
  const toolbarRef = useRef<HTMLDivElement | null>(null);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrikethrough, setIsStrikethrough] = useState(false);
  const activeBlock = useActiveBlock();

  const $updateToolbar = useCallback(() => {
    const selection = $getSelection();
    if ($isRangeSelection(selection)) {
      setIsBold(selection.hasFormat("bold"));
      setIsItalic(selection.hasFormat("italic"));
      setIsUnderline(selection.hasFormat("underline"));
      setIsStrikethrough(selection.hasFormat("strikethrough"));
    } else {
      setIsBold(false);
      setIsItalic(false);
      setIsUnderline(false);
      setIsStrikethrough(false);
    }
  }, []);

  useEffect(() => {
    return mergeRegister(
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(() => {
          $updateToolbar();
        });
      }),
      editor.registerCommand(
        SELECTION_CHANGE_COMMAND,
        (_payload, _editor) => {
          $updateToolbar();
          return false;
        },
        LowPriority
      ),
      editor.registerCommand(
        CAN_UNDO_COMMAND,
        (payload) => {
          setCanUndo(payload);
          return false;
        },
        LowPriority
      ),
      editor.registerCommand(
        CAN_REDO_COMMAND,
        (payload) => {
          setCanRedo(payload);
          return false;
        },
        LowPriority
      )
    );
  }, [editor, $updateToolbar]);

  function toggleBlock(
    type:
      | "h1"
      | "h2"
      | "h3"
      | "quote"
      | "paragraph"
      | "ul"
      | "ol"
      | "link"
      | "code"
      
  ) {
    const selection = $getSelection();
    if (!selection) return;

    if (type === "paragraph") {
      return $setBlocksType(selection, () => $createParagraphNode());
    }

    if (type === "h1")
      return $setBlocksType(selection, () => $createHeadingNode("h1"));
    if (type === "h2")
      return $setBlocksType(selection, () => $createHeadingNode("h2"));
    if (type === "h3")
      return $setBlocksType(selection, () => $createHeadingNode("h3"));
    if (type === "quote")
      return $setBlocksType(selection, () => $createQuoteNode());
    if (type === "ul")
      return $setBlocksType(selection, () => new ListNode("bullet"));
    if (type === "ol")
      return $setBlocksType(selection, () => new ListNode("number"));
    if (type === "link")
      return editor.dispatchCommand(TOGGLE_LINK_COMMAND, null);
    if (type === "code")
      return $setBlocksType(selection, () => $createCodeNode());
  }

  return (
    <div
      ref={toolbarRef}
      className="toolbar flex items-center gap-1 bg-[#0b1318] p-2 rounded-md mb-3 shadow-sm"
    >
      <button
        disabled={!canUndo}
        onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)}
        className="toolbar-item px-2 py-1 rounded bg-transparent hover:bg-gray-800 disabled:opacity-40 text-white"
        aria-label="Undo"
      >
        ↶
      </button>

      <button
        disabled={!canRedo}
        onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)}
        className="toolbar-item px-2 py-1 rounded bg-transparent hover:bg-gray-800 disabled:opacity-40 text-white"
        aria-label="Redo"
      >
        ↷
      </button>

      <Divider />

     
      <button
        onClick={() => editor.update(() => toggleBlock("h1"))}
        data-active={activeBlock === "h1" ? "" : undefined}
        className={`toolbar-item px-2 py-1 rounded ${
          activeBlock === "h1" ? "bg-gray-700" : "hover:bg-gray-800"
        } text-white`}
      >
        H1
      </button>

      <button
        onClick={() => editor.update(() => toggleBlock("h2"))}
        data-active={activeBlock === "h2" ? "" : undefined}
        className={`toolbar-item px-2 py-1 rounded ${
          activeBlock === "h2" ? "bg-gray-700" : "hover:bg-gray-800"
        } text-white`}
      >
        H2
      </button>

      <button
        onClick={() => editor.update(() => toggleBlock("h3"))}
        data-active={activeBlock === "h3" ? "" : undefined}
        className={`toolbar-item px-2 py-1 rounded ${
          activeBlock === "h3" ? "bg-gray-700" : "hover:bg-gray-800"
        } text-white`}
      >
        H3
      </button>

      <Divider />

      <button
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "bold")}
        className={`toolbar-item px-2 py-1 rounded ${
          isBold ? "bg-gray-700" : "hover:bg-gray-800"
        } text-white`}
        aria-label="Bold"
      >
        <Bold />
      </button>

      <button
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "italic")}
        className={`toolbar-item px-2 py-1 rounded ${
          isItalic ? "bg-gray-700" : "hover:bg-gray-800"
        } text-white`}
        aria-label="Italic"
      >
        <Italic />
      </button>

      <button
        onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, "underline")}
        className={`toolbar-item px-2 py-1 rounded ${
          isUnderline ? "bg-gray-700" : "hover:bg-gray-800"
        } text-white`}
        aria-label="Underline"
      >
        <Underline />
      </button>

      <button
        onClick={() =>
          editor.dispatchCommand(FORMAT_TEXT_COMMAND, "strikethrough")
        }
        className={`toolbar-item px-2 py-1 rounded ${
          isStrikethrough ? "bg-gray-700" : "hover:bg-gray-800"
        } text-white`}
        aria-label="Strikethrough"
      >
        <Strikethrough />
      </button>

      <Divider />

      <button
        onClick={() => editor.update(() => toggleBlock("ul"))}
        className="toolbar-item px-2 py-1 rounded hover:bg-gray-800 text-white"
      >
       <List />
      </button>

      <button
        onClick={() => editor.update(() => toggleBlock("ol"))}
        className="toolbar-item px-2 py-1 rounded hover:bg-gray-800 text-white"
      >
       <ListOrdered />
      </button>

      <Divider />
      <button
        onClick={() => {
          const url = prompt("أدخل الرابط:");
          if (url === null) return;
          if (url === "") {
            editor.dispatchCommand(TOGGLE_LINK_COMMAND, null); // إزالة الرابط
          } else {
            editor.dispatchCommand(TOGGLE_LINK_COMMAND, url);
          }
        }}
        className="toolbar-item px-2 py-1 rounded hover:bg-gray-800 text-white"
      >
        <Link /> 
      </button>

      {/* Code Block */}
      <button
        onClick={() => {
          editor.update(() => {
            toggleBlock("code");
          });
        }}
        className="toolbar-item px-2 py-1 rounded hover:bg-gray-800 text-white"
      >
<Code />
      </button>
      <Divider />

      <button
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "left")}
        className="toolbar-item px-2 py-1 rounded hover:bg-gray-800 text-white"
      >
        <AlignLeft />
      </button>

      <button
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "center")}
        className="toolbar-item px-2 py-1 rounded hover:bg-gray-800 text-white"
      >
        <AlignCenter />
      </button>

      <button
        onClick={() => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, "right")}
        className="toolbar-item px-2 py-1 rounded hover:bg-gray-800 text-white"
      >
        <AlignRight />
      </button>
    </div>
  );
}

function useActiveBlock() {
  const [editor] = useLexicalComposerContext();

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      return editor.registerUpdateListener(onStoreChange);
    },
    [editor]
  );

  const getSnapshot = useCallback(() => {
    return editor.getEditorState().read(() => {
      const selection = $getSelection();
      if (!$isRangeSelection(selection)) return null;

      const anchor = selection.anchor.getNode();
      let element =
        anchor.getKey() === "root"
          ? anchor
          : $findMatchingParent(anchor, (e) => {
              const parent = e.getParent();
              return parent !== null && $isRootOrShadowRoot(parent);
            });

      if (element === null) {
        element = anchor.getTopLevelElementOrThrow();
      }

      if ($isHeadingNode(element)) {
        return element.getTag();
      }

      return (element as any).getType ? (element as any).getType() : null;
    });
  }, [editor]);

  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
