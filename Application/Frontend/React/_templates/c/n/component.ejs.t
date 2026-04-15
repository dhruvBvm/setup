---
to: <%= path %>/<%= name %>/<%= name %>.jsx
---

import React from "react";
import styles from "./<%= name %>.module.scss";

const <%= name %> = () => {
  return (
    <div className={styles.<%= name.toLowerCase() %>}>
      <%= name %>
    </div>
  );
};

export default <%= name %>;