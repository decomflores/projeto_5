import { useState, useEffect, ChangeEvent } from 'react';
import { useDispatch } from 'react-redux';
import * as S from './styles';
import { remover, editar, alteraStatus } from '../../store/reducers/tarefas';
import TarefaClass from '../../models/Tarefa';
import { BotaoSalvar } from '../../styles';

import * as enums from '../../utils/enums/Tarefa';

type Props = TarefaClass;

const Tarefa = ({
  descricao: descricaoOriginal,
  prioridade,
  status,
  titulo,
  id,
}: Props) => {
  const dispatch = useDispatch();
  const [estaEditando, setEstaEditando] = useState(false);
  const [descricao, setDescricao] = useState('');

  useEffect(() => {
    if (descricaoOriginal.length > 0) {
      setDescricao(descricaoOriginal);
    }
  }, [descricaoOriginal]);

  function cancelarEdicao() {
    setEstaEditando(false);
    setDescricao(descricaoOriginal);
  }

  function alteraStatusTarefa(evento: ChangeEvent<HTMLInputElement>) {
    dispatch(
      alteraStatus({
        id,
        finalizado: evento.target.checked,
      })
    );
  }

  return (
    <S.Card>
      <S.LinhaSuperior>
        <label htmlFor={titulo}>
          <input
            type="checkbox"
            checked={status === enums.Status.CONCLUIDA}
            id={titulo}
            onChange={alteraStatusTarefa}
          />
        </label>
        <S.Titulo style={{ marginBottom: 0, marginLeft: 8 }}>
          {estaEditando && <em>Editando: </em>}
          {titulo}
        </S.Titulo>
      </S.LinhaSuperior>
      <S.Tag parametro="prioridade" prioridade={prioridade}>
        {prioridade}
      </S.Tag>
      <S.Tag parametro="status" status={status}>
        {status}
      </S.Tag>
      <S.Descricao
        disabled={!estaEditando}
        value={descricao}
        onChange={(evento) => setDescricao(evento.target.value)}
      />
      <S.BarraAcoes>
        {estaEditando ? (
          <>
            <BotaoSalvar
              onClick={() => {
                dispatch(
                  editar({
                    descricao,
                    prioridade,
                    status,
                    titulo,
                    id,
                  })
                );
                setEstaEditando(false);
              }}
            >
              Salvar
            </BotaoSalvar>
            <S.BotaoRemover onClick={cancelarEdicao}>Cancelar</S.BotaoRemover>
          </>
        ) : (
          <>
            <S.Botao onClick={() => setEstaEditando(true)}>Editar</S.Botao>
            <S.BotaoRemover onClick={() => dispatch(remover(id))}>
              Remover
            </S.BotaoRemover>
          </>
        )}
      </S.BarraAcoes>
    </S.Card>
  );
};

export default Tarefa;
