import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeHighlight from 'rehype-highlight';
import { Link as RouterLink } from 'react-router-dom';
import { Box } from '@mui/material';

const BASE = import.meta.env.BASE_URL;

const withBase = (src = '') =>
  src.startsWith('/') && !src.startsWith(BASE) ? BASE + src.slice(1) : src;

const withoutNode = (props) => {
  const rest = { ...props };
  delete rest.node;
  return rest;
};

const components = {
  a: ({ href = '', children, ...rawProps }) => {
    const props = withoutNode(rawProps);
    if (href.startsWith('/')) return <RouterLink to={href}>{children}</RouterLink>;
    if (href.startsWith('#')) return <a href={href} {...props}>{children}</a>;
    return <a href={href} target="_blank" rel="noreferrer" {...props}>{children}</a>;
  },
  img: ({ src, alt = '', ...props }) => (
    <img src={withBase(src)} alt={alt} loading="lazy" {...withoutNode(props)} />
  ),
  table: (props) => (
    <div className="table-wrap">
      <table {...withoutNode(props)} />
    </div>
  ),
};

const CODE = {
  bg: '#191816',
  text: '#E8E4DA',
  comment: '#8A857A',
  keyword: '#FF9E7A',
  string: '#B5D88A',
  number: '#F2C46D',
  title: '#8EC5FF',
  attr: '#D7A8FF',
};

const proseSx = (theme) => {
  const serif = theme.typography.fontFamilySerif;
  const mono = theme.typography.fontFamilyMono;
  return {
    fontFamily: serif,
    fontSize: { xs: '1.15rem', md: '1.25rem' },
    lineHeight: 1.7,
    color: 'text.primary',
    overflowWrap: 'break-word',
    '& p, & ul, & ol, & blockquote, & pre, & .table-wrap, & img': { my: 3 },
    '& h2': { ...theme.typography.h3, mt: 7, mb: 2 },
    '& h3': { ...theme.typography.h4, mt: 5, mb: 1.5 },
    '& h4': { ...theme.typography.h6, mt: 4, mb: 1 },
    '& h2, & h3, & h4': { scrollMarginTop: 96 },
    '& a': {
      color: 'primary.main',
      textDecoration: 'underline',
      textDecorationThickness: '1px',
      textUnderlineOffset: '3px',
      '&:hover': { textDecorationThickness: '2px' },
    },
    '& strong': { fontWeight: 600 },
    '& ul, & ol': { pl: 3.5 },
    '& li': { my: 1, pl: 0.5 },
    '& li::marker': { color: 'primary.main' },
    '& blockquote': {
      mx: 0,
      pl: 3,
      borderLeft: '3px solid',
      borderColor: 'primary.main',
      fontStyle: 'italic',
      fontSize: '1.15em',
      color: 'text.secondary',
    },
    '& hr': { border: 0, my: 6, textAlign: 'center', '&::after': { content: '"· · ·"', color: 'text.secondary', letterSpacing: '0.5em' } },
    '& img': { display: 'block', borderRadius: 3, border: '1px solid', borderColor: 'divider' },
    '& :not(pre) > code': {
      fontFamily: mono,
      fontSize: '0.8em',
      px: 0.75,
      py: 0.25,
      borderRadius: 1,
      bgcolor: 'background.subtle',
      border: '1px solid',
      borderColor: 'divider',
    },
    '& pre': {
      fontFamily: mono,
      fontSize: { xs: '0.8rem', md: '0.875rem' },
      lineHeight: 1.7,
      bgcolor: CODE.bg,
      color: CODE.text,
      p: { xs: 2, md: 3 },
      borderRadius: 3,
      overflowX: 'auto',
      border: '1px solid',
      borderColor: 'divider',
      mx: { md: -3 },
    },
    '& pre code': { fontFamily: 'inherit' },
    '& .hljs-comment, & .hljs-quote': { color: CODE.comment, fontStyle: 'italic' },
    '& .hljs-keyword, & .hljs-selector-tag, & .hljs-meta, & .hljs-built_in': { color: CODE.keyword },
    '& .hljs-string, & .hljs-regexp, & .hljs-addition': { color: CODE.string },
    '& .hljs-number, & .hljs-literal': { color: CODE.number },
    '& .hljs-title, & .hljs-section, & .hljs-type': { color: CODE.title },
    '& .hljs-attr, & .hljs-attribute, & .hljs-variable, & .hljs-params': { color: CODE.attr },
    '& .table-wrap': { overflowX: 'auto' },
    '& table': { width: '100%', borderCollapse: 'collapse', fontFamily: theme.typography.fontFamily, fontSize: '0.95rem' },
    '& th, & td': { textAlign: 'left', p: 1.25, borderBottom: '1px solid', borderColor: 'divider' },
    '& th': { fontWeight: 600 },
  };
};

const Markdown = ({ children }) => (
  <Box sx={proseSx}>
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug, rehypeHighlight]}
      components={components}
    >
      {children}
    </ReactMarkdown>
  </Box>
);

export default Markdown;
