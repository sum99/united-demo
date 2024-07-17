'use client';

import NextLink from 'next/link';
import { forwardRef } from 'react';
import { Link } from '@/theme/proxy/material';
import { LinkProps as LinkPropsMui } from '@mui/material';
import { LinkProps as LinkPropsNext } from 'next/dist/client/link';

const LinkBehaviour = forwardRef((props: LinkPropsNext, ref: any) => (
    <NextLink ref={ref} {...props} />
));
LinkBehaviour.displayName = 'LinkBehaviour';

const CsLink = (props: LinkPropsMui | LinkPropsNext | { href: any }) => <Link
    component={LinkBehaviour} {...props as LinkPropsMui} />;

export default CsLink;
