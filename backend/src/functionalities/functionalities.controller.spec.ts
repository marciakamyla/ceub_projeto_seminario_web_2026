import { Test, TestingModule } from '@nestjs/testing';
import { FunctionalitiesController } from './functionalities.controller';
import { FunctionalitiesService } from './functionalities.service';

describe('FunctionalitiesController', () => {
  let controller: FunctionalitiesController;
  let service: any;

  beforeEach(async () => {
    service = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [FunctionalitiesController],
      providers: [{ provide: FunctionalitiesService, useValue: service }],
    }).compile();

    controller = module.get<FunctionalitiesController>(FunctionalitiesController);
  });

  it('deve chamar service.create no método create', async () => {
    const dto = { nome: 'F', descricao: 'Desc', modulo: 'M' };
    service.create.mockResolvedValue({ id: '1', ...dto });

    const result = await controller.create(dto);
    expect(result.id).toBe('1');
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('deve chamar service.findAll no método findAll', async () => {
    const filters = { page: 1, limit: 10 };
    service.findAll.mockResolvedValue({ data: [], total: 0 });

    const result = await controller.findAll(filters);
    expect(result.total).toBe(0);
    expect(service.findAll).toHaveBeenCalledWith(filters);
  });

  it('deve chamar service.findOne no método findOne', async () => {
    service.findOne.mockResolvedValue({ id: '1' });
    const result = await controller.findOne('1');
    expect(result.id).toBe('1');
    expect(service.findOne).toHaveBeenCalledWith('1');
  });

  it('deve chamar service.update no método update', async () => {
    const dto = { nome: 'Novo' };
    service.update.mockResolvedValue({ id: '1', nome: 'Novo' });
    const result = await controller.update('1', dto);
    expect(result.nome).toBe('Novo');
    expect(service.update).toHaveBeenCalledWith('1', dto);
  });

  it('deve chamar service.remove no método remove', async () => {
    service.remove.mockResolvedValue({ id: '1' });
    const result = await controller.remove('1');
    expect(result.id).toBe('1');
    expect(service.remove).toHaveBeenCalledWith('1');
  });
});
