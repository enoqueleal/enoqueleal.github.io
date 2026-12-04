---
title: "Artigos"
weight: 1
bookIcon: article
bookHidden: true # a lista é a home; o item "Artigos" vem do menu do hugo.yaml
outputs: [rss] # só o feed /posts/index.xml; /posts/ é o redirecionamento da home
cascade:
  - target:
      kind: page
    params:
      bookHidden: true # os artigos ficam na lista desta página, não um a um no menu
---

Textos sobre engenharia de software, do mais recente para o mais antigo.
