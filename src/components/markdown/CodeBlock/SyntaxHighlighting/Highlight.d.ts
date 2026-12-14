import { PrismTheme } from 'prism-react-renderer';
import * as React from 'react';

type HighlightToken = {
  types: string[];
  content: string;
  empty?: boolean;
};

type LineInputProps = {
  style?: React.CSSProperties;
  className?: string;
  line: HighlightToken[];
  [key: string]: unknown;
};

type LineOutputProps = {
  style?: React.CSSProperties;
  className: string;
  [key: string]: unknown;
};

type TokenInputProps = {
  style?: React.CSSProperties;
  className?: string;
  token: HighlightToken;
  [key: string]: unknown;
};

type TokenOutputProps = {
  style?: React.CSSProperties;
  className: string;
  children: string;
  [key: string]: unknown;
};

declare class Highlight extends React.Component<{
  Prism: unknown;
  code: string;
  language: string;
  theme?: PrismTheme;
  children: (props: {
    className: string;
    style: React.CSSProperties;
    tokens: HighlightToken[][];
    getLineProps: (props: LineInputProps) => LineOutputProps;
    getTokenProps: (props: TokenInputProps) => TokenOutputProps;
  }) => React.ReactNode;
}> {}

export default Highlight;
