---
title: "Articles"
weight: 1
bookIcon: article
bookHidden: true # a lista é a home; o item "Artigos" vem do menu do hugo.yaml
outputs: [rss] # só o feed /posts/index.xml; /posts/ é o redirecionamento da home
cascade:
  - target:
      kind: page
    params:
      bookHidden: true # articles are listed on this page, not one by one in the menu
---

Writing about software engineering, newest first.
