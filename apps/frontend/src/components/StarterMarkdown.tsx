import Markdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";

const sanitizeSchema = {
	...defaultSchema,
	tagNames: [...(defaultSchema.tagNames ?? []), "u"]
};

function withoutNode<T extends { node?: unknown }>({ node, ...props }: T) {
	void node;
	return props;
}

export default function StarterMarkdown({ content }: { content: string }) {
	return (
		<Markdown
			rehypePlugins={[rehypeRaw, [rehypeSanitize, sanitizeSchema]]}
			components={{
				h1: (props) => (
					<h1 className="text-2xl font-bold my-3" {...withoutNode(props)} />
				),
				ul: (props) => (
					<ul className="list-disc pl-6 my-2" {...withoutNode(props)} />
				),
				ol: (props) => (
					<ol className="list-decimal pl-6 my-2" {...withoutNode(props)} />
				),
				p: (props) => <p className="my-2" {...withoutNode(props)} />,
				blockquote: (props) => (
					<blockquote
						className="border-l-4 border-slate-600 pl-4 my-2"
						{...withoutNode(props)}
					/>
				),
				u: (props) => <u className="underline" {...withoutNode(props)} />
			}}
		>
			{content}
		</Markdown>
	);
}
