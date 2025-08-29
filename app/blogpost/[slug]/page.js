import fs from "fs"
import matter from "gray-matter"
import { notFound } from "next/navigation";
import rehypeDocument from 'rehype-document'
import rehypeFormat from 'rehype-format'
import rehypeStringify from 'rehype-stringify'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import {unified} from 'unified'
import rehypePrettyCode from "rehype-pretty-code";
import { transformerCopyButton } from '@rehype-pretty/transformers'
export default async function Page({ params }) {
  const { slug } = await params;
  const filepath = `content/${params.slug}.md`
  if(!fs.existsSync(filepath)){
    notFound();
    return
  }
  const fileContent = fs.readFileSync(filepath, "utf-8");
  const {data, content} = matter(fileContent);
  
  const processor = await unified()
  .use(remarkParse)
  .use(remarkRehype)
  .use(rehypeDocument, {title: '👋🌍'})
  .use(rehypeFormat)
  .use(rehypeStringify)
  .use(rehypePrettyCode, {
    theme:"github-dark",
    transformers: [transformerCopyButton({
      visibility:'always',
      feedbackDuration:3000,
    })],
  })
  .process(content)

  const htmlContent = String(processor)
  return (
    <div className="max-w-5xl mx-auto rounded-lg shadow-md p-8 mt-8 dark:text-white-500">
      <h1 className="text-3xl font-bold mb-4">{data.title}</h1>
      <div className="flex items-center text-gray-600 text-sm mb-2 dark:text-white-500">
        <span className="mr-4">
          By <span className="font-semibold italic">{data.author}</span>
        </span>
        <span>{new Date(data.date).toLocaleDateString()}</span>
      </div>
      <p className="text-base text-gray-700 mb-6">&quot;{data.description}&quot;</p>
      <div
        className="prose dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </div>
  );
}


