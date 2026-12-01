/* eslint-disable react/require-default-props */
import Highcharts from 'highcharts';
import HCExportingData from 'highcharts/modules/export-data';
import HCExporting from 'highcharts/modules/exporting';
import HCPatternFill from 'highcharts/modules/pattern-fill';
import HighchartsReact from 'highcharts-react-official';
import PropTypes from 'prop-types';
import { useRef } from 'react';
import { useIntl } from 'react-intl';

import { getGraphOptions } from '../../../../utils/chartOptions';
import { domains, graphIds } from '../../../../utils/constants';
import { withDomain } from '../../../../utils/helpers';
import ChartWrapper from '../../../ChartWrapper';

HCExporting(Highcharts);
HCExportingData(Highcharts);
HCPatternFill(Highcharts);

function Chart({ domain = '', id = 'publi.apc.read-and-publish' }) {
  const chartRef = useRef();
  const intl = useIntl();
  const idWithDomain = withDomain(id, domain);
  const optionsGraph = getGraphOptions({ id, intl });
  optionsGraph.chart = {
    ...optionsGraph.chart,
    type: 'column',
  };
  optionsGraph.xAxis = {
    ...optionsGraph.xAxis,
    type: 'category',
    categories: [
      2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025,
    ],
  };
  optionsGraph.plotOptions = {
    ...optionsGraph.plotOptions,
    series: {
      stacking: 'normal',
      dataLabels: {
        enabled: true,
        backgroundColor: '#ffffff',
        borderRadius: 3,
        borderWidth: 0,
        padding: 3,
        style: {
          color: '#1e2864',
          fontWeight: 'bold',
          textOutline: 'none', // supprime le contour blanc par défaut
        },
      },
    },
  };
  optionsGraph.yAxis = {
    ...optionsGraph.yAxis,
    stackLabels: { enabled: true },
  };
  optionsGraph.series = [
    {
      color: '#eb6834',
      data: [
        10.76, 12.71, 14.55, 17.09, 20.95, 28.0, 34.41, 39.53, 43.18, 38.58,
        40.56,
      ],
      name: 'Frais unitaires estimés (M€ courants)',
    },
    {
      color: {
        pattern: {
          path: {
            // ligne en "/" + coins pour que le motif se raccorde sans coupure
            d: 'M 0 10 L 10 0 M -1 1 L 1 -1 M 9 11 L 11 9',
            stroke: '#eb6834',
            strokeWidth: 3.5,
          },
          width: 10,
          height: 10,
          backgroundColor: '#1e2864',
        },
      },
      data: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 8.91, 8.65, 43.02, 43.9],
      name: 'Accords R&P (M€ courants)',
    },
    {
      color: '#1e2864',
      data: [
        71.61, 76.74, 77.51, 74.81, 76.03, 75.66, 74.46, 66.81, 70.04, 35.56,
        34.29,
      ],
      name: 'Abonnements hors accords R&P (M€ courants)',
    },
  ];

  return (
    <ChartWrapper chartRef={chartRef} domain='' hasComments={false} id={id}>
      <HighchartsReact
        highcharts={Highcharts}
        id={idWithDomain}
        options={optionsGraph}
        ref={chartRef}
      />
    </ChartWrapper>
  );
}

Chart.propTypes = {
  domain: PropTypes.oneOf(domains),
  id: PropTypes.oneOf(graphIds),
};
export default Chart;
