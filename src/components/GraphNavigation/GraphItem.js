/* eslint-disable react/require-default-props */
import { Link as DSLink, SideMenuItem } from '@dataesr/react-dsfr';
import PropTypes from 'prop-types';
import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

import useLang from '../../utils/Hooks/useLang';
import useViewport from '../../utils/Hooks/useViewport';
import GraphNavigationLink from './GraphNavigationLink';
import GraphTabSubItem from './GraphTabSubItem';

// eslint-disable-next-line no-unused-vars
function GraphItem({ isDisplayed = null, links, mainLabel, paths, __TYPE = 'GraphItem' }) {
  const { pathname, search } = useLocation();
  const { mobile, tablet, desktop } = useViewport();
  const viewPort = useRef('desktop');
  const { lang } = useLang();

  useEffect(() => {
    const objMargin = {
      mobile: 220,
      tablet: -90,
      desktop: -130,
    };
    const query = new URLSearchParams(search);
    const queryId = query.get('id');
    if (queryId) {
      const element = document.getElementById(`${queryId}`);

      if (element) {
        setTimeout(() => {
          const { left, top } = element.getBoundingClientRect();
          if (!desktop) {
            viewPort.current = mobile ? 'mobile' : 'tablet';
          }
          window.scrollTo(
            left,
            top + window.scrollY + objMargin[viewPort.current],
          );
        }, 800);
      }
    }
  }, [desktop, mainLabel, mobile, search]);

  function getUrl(href, s) {
    const params = href.split('?');
    const params1 = params.length > 0 ? new URLSearchParams(params[1]) : [];
    const params2 = new URLSearchParams(s);
    params2.delete('id');
    params2.forEach((value, key) => {
      params1.append(key, value);
    });
    return `${params[0]}?${params1.toString()}`;
  }

  return (
    <>
      {mobile && (isDisplayed || isDisplayed == null) && (
        <SideMenuItem key={uuidv4()} title={mainLabel}>
          {links.map(
            (link) => link
              && (link.isDisplayed === undefined || link.isDisplayed) && (
              <DSLink
                as={<Link to={getUrl(link.href[lang], search)} />}
                className='no-border'
                key={uuidv4()}
              >
                <div className='color-white fs-14-24 pb-8'>{link.label}</div>
              </DSLink>
            ),
          )}
        </SideMenuItem>
      )}
      {(desktop || tablet) && (isDisplayed || isDisplayed == null) && (
        <GraphTabSubItem
          activeTab={paths.indexOf(`${pathname}`) > -1}
          key={uuidv4()}
          label={mainLabel}
        >
          {links.map(
            (link, index) => link
              && (link.isDisplayed === undefined || link.isDisplayed) && (
              <GraphNavigationLink
                href={getUrl(link.href[lang], search)}
                key={uuidv4()}
                label={link.label}
                hasHr={index === 0}
              />
            ),
          )}
        </GraphTabSubItem>
      )}
    </>
  );
}

GraphItem.propTypes = {
  isDisplayed: PropTypes.bool,
  links: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      href: PropTypes.shape({
        en: PropTypes.string.isRequired,
        fr: PropTypes.string.isRequired,
      }),
      isDisplayed: PropTypes.bool,
    }),
  ).isRequired,
  mainLabel: PropTypes.string.isRequired,
  paths: PropTypes.arrayOf(PropTypes.string).isRequired,
  // eslint-disable-next-line react/no-unused-prop-types
  __TYPE: PropTypes.string,
};

export default GraphItem;
