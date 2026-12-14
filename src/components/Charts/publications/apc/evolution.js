/* eslint-disable react/require-default-props */
import Highcharts from 'highcharts';
import HCExportingData from 'highcharts/modules/export-data';
import HCExporting from 'highcharts/modules/exporting';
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

function Chart({ domain = '', hasComments = true, hasFooter = true, id = 'publi.apc.evolution' }) {
  const chartRef = useRef();
  const intl = useIntl();
  const [chartComments, setChartComments] = useState('');
  const idWithDomain = withDomain(id, domain);
  const optionsGraph = getGraphOptions({ id, intl });
  optionsGraph.legend = { enabled: false };
  optionsGraph.plotOptions = {
    ...optionsGraph.plotOptions,
    series: {
      stacking: 'normal',
      dataLabels: {
        color: 'black',
        enabled: true,
        format: '{y} M€',
      },
    },
  };
  optionsGraph.series = [
    {
      name: 'Frais de publication',
      color: getCSSValue('--apc-blue'),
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
      color: getCSSValue('--g-200'),
      from: 9,
      label: { text: 'Accord Lire & publier' },
      to: 12,
    }],
  };
  optionsGraph.yAxis = {
    ...optionsGraph.yAxis,
    title: { text: 'Frais de publication par an (M€)' },
  };
  optionsGraph.tooltip = {
    ...optionsGraph.tooltip,
    headerFormat: 'Frais de publication: ',
    pointFormat: '<b>{point.y} M€</b>',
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
