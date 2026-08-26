import { defineConfig, defineDocs } from 'fumadocs-mdx/config'
import { visit } from 'unist-util-visit'

import type { Root, TableRow } from 'mdast'
import type { Handle, Info, State } from 'mdast-util-to-markdown'
import type { Transformer } from 'unified'

export const docs = defineDocs({
  dir: 'content/docs',
})

export default defineConfig({
  mdxOptions: {
    remarkPlugins: (plugins) => [remarkMarkTableHeaders, ...plugins],
    remarkStructureOptions: {
      stringify: { handlers: { tableRow: tableRow as Handle } },
      types: ['heading', 'paragraph', 'blockquote', 'tableRow'],
    },
  },
})

interface HeaderRowData {
  isTableHeader?: boolean
}

function remarkMarkTableHeaders(): Transformer<Root, Root> {
  return (tree) => {
    visit(tree, 'table', (table) => {
      const header = table.children[0]
      if (header) Object.assign((header.data ??= {}) as HeaderRowData, { isTableHeader: true })
    })
  }
}

/** Table headers repeat on every row otherwise, which pollutes the search index. */
function tableRow(node: TableRow, _parent: unknown, state: State, info: Info): string {
  if ((node.data as HeaderRowData | undefined)?.isTableHeader) return ''

  return node.children
    .map((cell) => state.containerPhrasing(cell, info).trim())
    .filter(Boolean)
    .join(' — ')
}
