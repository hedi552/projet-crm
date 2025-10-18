import { Test, TestingModule } from '@nestjs/testing';
import { Tache } from './tache';

describe('Tache', () => {
  let provider: Tache;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Tache],
    }).compile();

    provider = module.get<Tache>(Tache);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
