/* eslint-disable react/require-default-props */
import { Button, Card, CardDescription } from '@dataesr/react-dsfr';
import PropTypes from 'prop-types';
import React from 'react';
import { useNavigate } from 'react-router-dom';

import Loader from '../Loader';
import Gauge from './Gauge';

function DataCard({
  background = 'green',
  buttonHref = '',
  buttonLabel = '',
  isPercentage = false,
  nbGaugePosition = '66',
  sentence = '',
  value = 0,
}) {
  const navigate = useNavigate();

  return (
    <Card
      bodyClassName={background}
      className='bso-datacard text-center'
      hasArrow={false}
      hasBorder={false}
      href='/'
    >
      <CardDescription as='div'>
        {value || isPercentage ? (
          <>
            {isPercentage ? (
              <Gauge value={value} nbPosition={nbGaugePosition} />
            ) : (
              <p className='top-data marianne-extra-bold'>{value}</p>
            )}
          </>
        ) : (
          <Loader />
        )}
        <p className='sentence'>{sentence}</p>
        {buttonLabel && (
          <Button
            className='btn-bottom btn-blue color-white'
            icon='ri-arrow-down-line'
            iconPosition='right'
            size='sm'
            title={buttonLabel}
            onClick={() => buttonHref && navigate(buttonHref)}
          >
            {buttonLabel}
          </Button>
        )}
      </CardDescription>
    </Card>
  );
}

DataCard.propTypes = {
  background: PropTypes.oneOf([
    'yellow',
    'pink',
    'aqua',
    'green',
    'brown',
    'blue',
  ]),
  buttonHref: PropTypes.string,
  buttonLabel: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  isPercentage: PropTypes.bool,
  nbGaugePosition: PropTypes.string,
  sentence: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
};

export default DataCard;
