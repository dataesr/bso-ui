/* eslint-disable react/require-default-props */
import Highcharts from 'highcharts';
import HCExportingData from 'highcharts/modules/export-data';
import HCExporting from 'highcharts/modules/exporting';
import HighchartsReact from 'highcharts-react-official';
import PropTypes from 'prop-types';
import { useRef } from 'react';
import { useIntl } from 'react-intl';

import { getGraphOptions } from '../../../../utils/chartOptions';
import { domains, graphIds } from '../../../../utils/constants';
import { getCSSValue, withDomain } from '../../../../utils/helpers';
import ChartWrapper from '../../../ChartWrapper';

HCExporting(Highcharts);
HCExportingData(Highcharts);

function Chart({
  domain = '',
  id = 'publi.apc.evolution',
}) {
  const chartRef = useRef();
  const intl = useIntl();
  const idWithDomain = withDomain(id, domain);
  const optionsGraph = getGraphOptions({ id, intl });
  optionsGraph.legend = { enabled: false };
  optionsGraph.series = [
    {
      name: 'Etude de 2026',
      color: '#1e2864',
      data: [
        7.05, 8.09, 10.76, 12.71, 14.55, 17.09, 20.95, 28.0, 34.41, 39.53,
        43.18, 38.58, 40.56,
      ],
    },
  ];
  optionsGraph.xAxis = {
    ...optionsGraph.xAxis,
    categories: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    plotBands: [{
      color: getCSSValue('--g-300'),
      from: 9,
      label: { text: 'Accord Lire & publier' },
      to: 12,
    }],
  };

  return (
    <ChartWrapper
      chartRef={chartRef}
      domain=''
      hasComments={false}
      id={id}
    >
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
