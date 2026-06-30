import { MultiSelectListItem } from '@spoke-bric/components/atoms';
import { Shallow } from 'shallow-render';
import { PASCOptimalPathFormComponent } from './pasc-optimal-path-form.component';
import { PASCOptimalPathFormModule } from './pasc-optimal-path-form.module';

describe('PASC MenuItemComponent', () => {
  let shallow: Shallow<PASCOptimalPathFormComponent>;
  const nodeList: MultiSelectListItem[] = [
    {
      type: 'Disease',
      name: 'ABC',
      color: '#880E4F'
    },
    {
      type: 'Gene',
      name: 'California',
      color: '#6A1B9A'
    },
    {
      type: 'Pathway',
      name: 'Florida',
      color: '#F57C00'
    },
    {
      type: 'Pharmacologic',
      name: 'Texas',
      color: '#90CAF9'
    },
  ];

  beforeEach(() => {
    shallow = new Shallow(PASCOptimalPathFormComponent, PASCOptimalPathFormModule);
  });

  it('creates', async () => {
    const { instance } = await shallow.render();
    expect(instance).toBeDefined();
  });

  it('find clicked', async () => {
    const { instance } = await shallow.render();
    instance.selectedStartNodesChanged(nodeList);
    instance.selectedEndNodesChanged(nodeList);
    instance.findPath();
    expect(instance.findButtonClick.emit).toHaveBeenCalled();
  });

  it('changes selected start nodes', async () => {
    const { instance } = await shallow.render();
    instance.selectedStartNodesChanged(nodeList);
    expect(instance.selectedOptionsStartNodes).toEqual(nodeList);
  });

  it('changes selected end nodes', async () => {
    const { instance } = await shallow.render();
    instance.selectedEndNodesChanged(nodeList);
    expect(instance.selectedOptionsEndNodes).toEqual(nodeList);
  });
});
