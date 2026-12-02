/* eslint-disable react/require-default-props */
import './fields.scss';

import { Col, Container, Row } from '@dataesr/react-dsfr';
import Highcharts from 'highcharts';
import HCExportingData from 'highcharts/modules/export-data';
import HCExporting from 'highcharts/modules/exporting';
import HCPatternFill from 'highcharts/modules/pattern-fill';
import HighchartsReact from 'highcharts-react-official';
import PropTypes from 'prop-types';
import { useEffect, useMemo, useState } from 'react';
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

function Chart({ domain = '', hasComments = true, hasFooter = true, id = 'publi.apc.fields' }) {
  const intl = useIntl();
  const [chartComments, setChartComments] = useState('');
  const idWithDomain = withDomain(id, domain);
  const optionsGraphModel = getGraphOptions({ id, intl });
  optionsGraphModel.chart = {
    ...optionsGraphModel.chart,
    type: 'column',
  };
  optionsGraphModel.legend = { enabled: false };
  optionsGraphModel.plotOptions = {
    ...optionsGraphModel.plotOptions,
    series: { stacking: 'normal' },
  };
  optionsGraphModel.series = [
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
    },
    {
      color: getCSSValue('--apc-orange'),
    },
  ];
  optionsGraphModel.xAxis = {
    ...optionsGraphModel.xAxis,
    type: 'category',
    categories: [
      2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025,
    ],
  };
  optionsGraphModel.yAxis = {
    ...optionsGraphModel.yAxis,
    stackLabels: { enabled: true },
    title: { text: 'Nombre de publications' },
  };

  const data = useMemo(() => [{
    data: [
      {
        data: [
          0, 0, 0, 0, 0, 0, 0, 0, 0, 325, 593, 1637, 2030,
        ],
        name: 'Sciences de la vie : ouverts sous accord R&P, sans frais estimés (documents) (Couperin)',
      },
      {
        data: [
          2059, 2128, 2288, 2483, 2757, 2884, 3226,
          3881, 4447, 4356, 4320, 3295, 3226,
        ],
        name: 'Sciences de la vie : avec frais unitaires estimés (documents)',
      },
    ],
    name: 'Sciences de la vie',
  }, {
    data: [
      {
        data: [
          0, 0, 0, 0, 0, 0, 0, 3, 0, 343, 697, 2732, 3460,
        ],
        name: 'Santé : ouverts sous accord R&P, sans frais estimés (documents) (Couperin)',
      },
      {
        data: [
          1670, 1987, 2113, 2268, 2674, 2957, 3530, 4897,
          5734, 6129, 5882, 4621, 4754,
        ],
        name: 'Santé : avec frais unitaires estimés (documents)',
      },
    ],
    name: 'Santé',
  }, {
    data: [
      {
        data: [
          0, 0, 0, 0, 0, 0, 0, 0, 0, 804, 1175, 4189, 5105,
        ],
        name: 'Sciences physiques : ouverts sous accord R&P, sans frais estimés (documents) (Couperin)',
      },
      {
        data: [
          953, 1108, 1494, 1741, 2155, 2626, 3243, 4221,
          5236, 5356, 6026, 4716, 4678,
        ],
        name: 'Sciences physiques : avec frais unitaires estimés (documents)',
      },
    ],
    name: 'Sciences physiques',
  }, {
    data: [
      {
        data: [
          0, 0, 0, 0, 0, 0, 0, 1, 1, 123, 232, 755, 980,
        ],
        name: 'Sciences humaines et sociales : ouverts sous accord R&P, sans frais estimés (documents) (Couperin)',
      },
      {
        data: [
          246, 298, 343, 355, 464, 534, 654, 908, 1232,
          1386, 1348, 1230, 1271,
        ],
        name: 'Sciences humaines et sociales : avec frais unitaires estimés (documents)',
      },
    ],
    name: 'Sciences humaines et sociales',
  }], []);

  const graphs = data.map((d) => {
    const optionsGraph = JSON.parse(JSON.stringify(optionsGraphModel));
    optionsGraph.series[0] = {
      ...optionsGraph.series[0],
      ...d.data[0],
    };
    optionsGraph.series[1] = {
      ...optionsGraph.series[1],
      ...d.data[1],
    };
    optionsGraph.title = {
      ...optionsGraph.title,
      text: d.name,
    };
    return optionsGraph;
  });

  useEffect(() => {
    setChartComments(customComments(data, idWithDomain, intl));
  }, [data, idWithDomain, intl]);

  return (
    <ChartWrapper
      domain=''
      enableExport={false}
      hasComments={false}
      hasFooter={hasFooter}
      id={id}
    >
      <div className='legend'>
        <span>
          <span className='legend-bullet legend-apc' />
          <span className='px-7 legend-label'>Publications avec frais payés</span>
        </span>
        <span className='px-20'>
          <span className='legend-bullet legend-r-and-p' />
          <span className='px-7 legend-label'>Publications ouvertes sous un accord lire et publier</span>
        </span>
      </div>
      <Container>
        <Row>
          {graphs.map((graphOptions, i) => (
            <Col n='3' key={graphOptions.series[0].name}>
              <HighchartsReact
                highcharts={Highcharts}
                id={`${idWithDomain}-${i}`}
                options={graphOptions}
              />
            </Col>
          ))}
        </Row>
      </Container>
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
