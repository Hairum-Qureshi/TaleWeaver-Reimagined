import {
	MDXEditor,
	type MDXEditorMethods,
	headingsPlugin,
	listsPlugin,
	quotePlugin,
	markdownShortcutPlugin,
	toolbarPlugin,
	BoldItalicUnderlineToggles,
	BlockTypeSelect,
	Separator,
	ListsToggle,
	UndoRedo
} from "@mdxeditor/editor";
import { useRef, useState } from "react";
import "@mdxeditor/editor/style.css";
import "../css/starter-editor.css";

export default function Editor({
	setHasText
}: {
	setHasText: (hasText: boolean) => void;
}) {
	const editorRef = useRef<MDXEditorMethods>(null);
	const [markdown, setMarkdown] = useState("");

	const handleChange = (value: string) => {
		setMarkdown(value);
		setHasText(value.trim().length > 0);
	};

	return (
		<div className="overflow-hidden rounded-md border border-slate-700 bg-slate-950/40 transition-colors focus-within:border-slate-400">
			<MDXEditor
				ref={editorRef}
				className="starter-editor dark-theme"
				markdown={markdown}
				onChange={handleChange}
				contentEditableClassName="starter-editor-content prose prose-sm prose-invert max-w-none"
				placeholder="Start writing your starter..."
				plugins={[
					headingsPlugin({
						allowedHeadingLevels: [1]
					}),
					listsPlugin({
						disableOrderedList: true,
						disableTaskList: true
					}),
					quotePlugin(),
					markdownShortcutPlugin(),
					toolbarPlugin({
						toolbarClassName: "starter-editor-toolbar",
						toolbarContents: () => (
							<>
								<BlockTypeSelect />
								<Separator />
								<BoldItalicUnderlineToggles />
								<Separator />
								<ListsToggle options={["bullet", "number"]} />
								<UndoRedo />
							</>
						)
					})
				]}
			/>
		</div>
	);
}
