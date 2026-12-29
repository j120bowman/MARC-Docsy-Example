---
title: MARC
description: "The Michigan Area Repeater Council (MARC) serves the amateur radio community in the lower peninsula through frequncy coordination of amateur radio repeaters, promoting efficient use of the allocated amateur radio spectrum."
params:
  body_class: td-navbar-links-all-active
---

{{% blocks/cover
  title="Welcome to the Michigan Area Repeater Council!"
  height="full td-below-navbar"
  image_anchor="top"
%}}

<!--
  Want a cover without an image?
  Add the following argument to the blocks/cover shortcode:
    color="primary bg-gradient td-below-navbar"
-->

<!-- prettier-ignore -->
{{% _param description %}}
{.display-6}

<!-- prettier-ignore -->
<div class="td-cta-buttons my-5">
  <a {{% _param btn-lg primary %}} href="coordination/">
    Learn more
  </a>
  <a {{% _param btn-lg secondary %}}
    href="{{% param github_repo %}}"
    target="_blank" rel="noopener noreferrer">
    Get the code
    {{% _param FA brands github "" %}}
  </a>
</div>

{{% blocks/link-down color="info" %}}

{{% /blocks/cover %}}

{{% blocks/lead color="white" %}}



{{% /blocks/lead %}}

{{% blocks/section color="primary" type="row" %}}

{{% blocks/feature title="Placeholder!" icon="fa-lightbulb" %}}

placeholder 1 text.


{{% /blocks/feature %}}

{{% blocks/feature
  title="Placeholder2!" icon="fab fa-github"
  url="https://www.miarc.com"
%}}

[Current MARC Website](https://www.miarc.com)

{{% /blocks/feature %}}

{{% blocks/feature
  title="Placeholder 3!" icon="fab fa-x-twitter"
  url="https://miarc.com"
%}}

Sample Text

{{% /blocks/feature %}}

{{% /blocks/section %}}

{{% blocks/section color="white" type="row text-center h1" %}}

This is the second section

{{% /blocks/section %}}

{{% blocks/section color="secondary" type="row text-center h1" %}}

This is the another section with center alignment

{{% /blocks/section %}}
