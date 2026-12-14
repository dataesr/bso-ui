/* eslint-disable react/require-default-props */
import Highcharts from 'highcharts';
import HCExportingData from 'highcharts/modules/export-data';
import HCExporting from 'highcharts/modules/exporting';
import HCPatternFill from 'highcharts/modules/pattern-fill';
import HighchartsReact from 'highcharts-react-official';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import { useIntl } from 'react-intl';

import customComments from '../../../../utils/chartComments';
import { getGraphOptions } from '../../../../utils/chartOptions';
import { domains, graphIds } from '../../../../utils/constants';
import { getCSSValue, withDomain } from '../../../../utils/helpers';
import ChartWrapper from '../../../ChartWrapper';
import GraphComments from '../../graph-comments';

HCExporting(Highcharts);
HCExportingData(Highcharts);
HCPatternFill(Highcharts);

function Chart({ domain = '', hasComments = true, hasFooter = true, id = 'publi.apc.read-and-publish' }) {
  const chartRef = useRef();
  const intl = useIntl();
  const [chartComments, setChartComments] = useState('');
  const idWithDomain = withDomain(id, domain);
  const optionsGraph = getGraphOptions({ id, intl });
  optionsGraph.chart = {
    ...optionsGraph.chart,
    type: 'column',
  };
  optionsGraph.plotOptions = {
    ...optionsGraph.plotOptions,
    series: {
      stacking: 'normal',
      dataLabels: {
        backgroundColor: '#ffffff',
        borderRadius: 3,
        borderWidth: 0,
        enabled: true,
        format: '{y} M€',
        padding: 3,
        style: {
          color: getCSSValue('--apc-blue'),
          fontWeight: 'bold',
          textOutline: 'none',
        },
      },
    },
  };
  optionsGraph.series = [
    {
      color: getCSSValue('--apc-orange'),
      data: [
        10.76, 12.71, 14.55, 17.09, 20.95, 28.0, 34.41, 39.53, 43.18, 38.58,
        40.56,
      ],
      name: 'Frais de publication',
    },
    {
      color: {
        pattern: {
          path: {
            // ligne en "/" + coins pour que le motif se raccorde sans coupure
            d: 'M 0 10 L 10 0 M -1 1 L 1 -1 M 9 11 L 11 9',
            stroke: getCSSValue('--apc-orange'),
            strokeWidth: 3.5,
          },
          width: 10,
          height: 10,
          backgroundColor: getCSSValue('--apc-blue'),
        },
      },
      data: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 8.91, 8.65, 43.02, 43.9],
      name: 'Accords lire et publier: lecture et publication',
    },
    {
      color: getCSSValue('--apc-blue'),
      data: [
        71.61, 76.74, 77.51, 74.81, 76.03, 75.66, 74.46, 66.81, 70.04, 35.56,
        34.29,
      ],
      name: 'Abonnements (revues ERE)',
    },
  ];
  optionsGraph.xAxis = {
    ...optionsGraph.xAxis,
    type: 'category',
    categories: [
      2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025,
    ],
  };
  optionsGraph.yAxis = {
    ...optionsGraph.yAxis,
    stackLabels: {
      enabled: true,
      format: '{total} M€',
    },
    title: { text: 'M€ courants' },
  };

  useEffect(() => {
    setChartComments(customComments({}, idWithDomain, intl));
  }, [idWithDomain, intl]);

  return (
    <ChartWrapper
      chartRef={chartRef}
      domain=''
      hasComments={false}
      hasFooter={hasFooter}
      id={id}
    >
      <HighchartsReact
        highcharts={Highcharts}
        id={idWithDomain}
        options={optionsGraph}
        ref={chartRef}
      />
      {hasComments && chartComments && (
        <GraphComments comments={chartComments} hasFooter={hasFooter} />
      )}
    </ChartWrapper>
  );
}

Chart.propTypes = {
  domain: PropTypes.oneOf(domains),
  hasComments: PropTypes.bool,
  hasFooter: PropTypes.bool,
  id: PropTypes.oneOf(graphIds),
};
export default Chart;
