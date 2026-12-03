/*
 * Seigaiha (青海波, "ondas do mar azul"): padrão japonês de escamas de onda,
 * feito só com radial-gradients — sem imagem extra para baixar.
 * `fill` = cor de fundo, `line` = cor dos arcos, `size` = largura do módulo.
 */
export function seigaiha(fill, line, size = 80) {
  return `
    background-color: ${fill};
    background-image:
      radial-gradient(circle at 100% 150%, ${fill} 24%, ${line} 24%, ${line} 28%, ${fill} 28%, ${fill} 36%, ${line} 36%, ${line} 40%, transparent 40%, transparent),
      radial-gradient(circle at 0 150%, ${fill} 24%, ${line} 24%, ${line} 28%, ${fill} 28%, ${fill} 36%, ${line} 36%, ${line} 40%, transparent 40%, transparent),
      radial-gradient(circle at 50% 100%, ${line} 10%, ${fill} 10%, ${fill} 23%, ${line} 23%, ${line} 30%, ${fill} 30%, ${fill} 43%, ${line} 43%, ${line} 50%, ${fill} 50%, ${fill} 63%, ${line} 63%, ${line} 71%, transparent 71%, transparent),
      radial-gradient(circle at 100% 50%, ${line} 5%, ${fill} 5%, ${fill} 15%, ${line} 15%, ${line} 20%, ${fill} 20%, ${fill} 29%, ${line} 29%, ${line} 34%, ${fill} 34%, ${fill} 44%, ${line} 44%, ${line} 49%, transparent 49%, transparent),
      radial-gradient(circle at 0 50%, ${line} 5%, ${fill} 5%, ${fill} 15%, ${line} 15%, ${line} 20%, ${fill} 20%, ${fill} 29%, ${line} 29%, ${line} 34%, ${fill} 34%, ${fill} 44%, ${line} 44%, ${line} 49%, transparent 49%, transparent);
    background-size: ${size}px ${size / 2}px;
  `;
}
